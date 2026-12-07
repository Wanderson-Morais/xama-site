/* Pequeno motor de renderização: lê o modelo da página (template),
   preenche os {{valores}} e atualiza só o que mudou a cada estado novo. */
(function () {
  'use strict';

  var EVENTS = {
    onclick: 'click', onmouseenter: 'mouseenter', onmouseleave: 'mouseleave',
    onmousemove: 'mousemove', onfocus: 'focus', onchange: 'change', oninput: 'input'
  };

  function lookup(expr, scope) {
    expr = expr.trim();
    if (expr === 'false') return false;
    if (expr === 'true') return true;
    if (expr === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(expr)) return parseFloat(expr);
    var parts = expr.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }

  var ONE = /^\{\{([^}]*)\}\}$/;
  var MANY = /\{\{([^}]*)\}\}/g;

  function evalAttr(raw, scope) {
    var m = raw.match(ONE);
    if (m) return lookup(m[1], scope);
    if (raw.indexOf('{{') < 0) return raw;
    return raw.replace(MANY, function (_, e) {
      var v = lookup(e, scope);
      return v == null || v === false ? '' : String(v);
    });
  }

  function child(scope, name, value) {
    var s = Object.create(scope);
    s[name] = value;
    return s;
  }

  // transforma o modelo em uma lista de "nós desejados" para este estado
  function expand(nodes, scope, out) {
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.nodeType === 3) {
        out.push({ text: true, tpl: n, value: evalAttr(n.nodeValue, scope) });
      } else if (n.nodeType === 1) {
        var tag = n.localName;
        if (tag === 'sc-for') {
          var list = lookup((n.getAttribute('list') || '').replace(/^\{\{|\}\}$/g, ''), scope) || [];
          var as = n.getAttribute('as') || 'item';
          for (var k = 0; k < list.length; k++) expand(n.childNodes, child(scope, as, list[k]), out);
        } else if (tag === 'sc-if') {
          var v = lookup((n.getAttribute('value') || '').replace(/^\{\{|\}\}$/g, ''), scope);
          if (v) expand(n.childNodes, scope, out);
        } else {
          out.push({ tpl: n, scope: scope });
        }
      }
    }
    return out;
  }

  function sameKind(dom, want) {
    if (!dom) return false;
    if (want.text) return dom.nodeType === 3;
    return dom.nodeType === 1 && dom._tpl === want.tpl;
  }

  function create(want) {
    if (want.text) return document.createTextNode(want.value == null ? '' : String(want.value));
    var el = want.tpl.cloneNode(false);
    var attrs = Array.prototype.slice.call(el.attributes);
    for (var i = 0; i < attrs.length; i++) if (attrs[i].value.indexOf('{{') >= 0) el.removeAttribute(attrs[i].name);
    el._tpl = want.tpl;
    el._a = {};
    return el;
  }

  function patchAttrs(el, tpl, scope) {
    var attrs = tpl.attributes;
    for (var i = 0; i < attrs.length; i++) {
      var name = attrs[i].name, raw = attrs[i].value;
      if (raw.indexOf('{{') < 0) continue;
      var v = evalAttr(raw, scope);
      if (name === 'ref') {
        if (typeof v === 'function' && el._ref !== v) { el._ref = v; v(el); }
        continue;
      }
      if (EVENTS[name]) {
        var type = EVENTS[name];
        if (!el._ev) el._ev = {};
        if (!el._ev[type]) {
          el._ev[type] = { fn: null };
          (function (slot) {
            el.addEventListener(type, function (e) { if (typeof slot.fn === 'function') slot.fn(e); });
          })(el._ev[type]);
        }
        el._ev[type].fn = v;
        continue;
      }
      if (el._a[name] === v) continue;
      el._a[name] = v;
      if (v == null || v === false) el.removeAttribute(name);
      else el.setAttribute(name, String(v));
    }
  }

  function patchChildren(parent, wants) {
    var i = 0;
    for (; i < wants.length; i++) {
      var want = wants[i], dom = parent.childNodes[i];
      if (!sameKind(dom, want)) {
        var fresh = create(want);
        if (dom) parent.insertBefore(fresh, dom); else parent.appendChild(fresh);
        dom = fresh;
      }
      if (want.text) {
        var t = want.value == null ? '' : String(want.value);
        if (dom.nodeValue !== t) dom.nodeValue = t;
      } else {
        patchAttrs(dom, want.tpl, want.scope);
        patchChildren(dom, expand(want.tpl.childNodes, want.scope, []));
      }
    }
    while (parent.childNodes.length > wants.length) parent.removeChild(parent.lastChild);
  }

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (patch) {
    var next = typeof patch === 'function' ? patch(this.state) : patch;
    for (var k in next) this.state[k] = next[k];
    if (this._schedule) this._schedule();
  };

  function mount(Component, template, root) {
    var comp = new Component({});
    var queued = false;
    function render() {
      queued = false;
      var vals = comp.renderVals ? comp.renderVals() : {};
      patchChildren(root, expand(template.content.childNodes, vals, []));
    }
    comp._schedule = function () {
      if (queued) return;
      queued = true;
      Promise.resolve().then(render);
    };
    render();
    if (comp.componentDidMount) comp.componentDidMount();
    window.addEventListener('pagehide', function () { if (comp.componentWillUnmount) comp.componentWillUnmount(); });
    return comp;
  }

  window.DCLogic = DCLogic;
  window.mountPage = mount;
})();
