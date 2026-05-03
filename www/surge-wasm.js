var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const import_meta = {};
async function SurgeModule(moduleArg = {}) {
  var moduleRtn;
  var m = moduleArg, aa = !!globalThis.WorkerGlobalScope, ba = "./this.program", ca = import_meta.url, da = "", ea, fa;
  if (globalThis.window || aa) {
    try {
      da = new URL(".", ca).href;
    } catch (e) {
    }
    aa && (fa = (a) => {
      var b = new XMLHttpRequest();
      b.open("GET", a, false);
      b.responseType = "arraybuffer";
      b.send(null);
      return new Uint8Array(b.response);
    });
    ea = async (a) => {
      a = await fetch(a, { credentials: "same-origin" });
      if (a.ok) return a.arrayBuffer();
      throw Error(a.status + " : " + a.url);
    };
  }
  var ha = console.log.bind(console), p = console.error.bind(console), ia, ja = false, ka, la, ma, na = false;
  function oa() {
    var a = pa.buffer;
    q = new Int8Array(a);
    t = new Int16Array(a);
    v = new Uint8Array(a);
    qa = new Uint16Array(a);
    y = new Int32Array(a);
    z = new Uint32Array(a);
    m.HEAPF32 = ra = new Float32Array(a);
    sa = new Float64Array(a);
    B = new BigInt64Array(a);
    ta = new BigUint64Array(a);
  }
  function D(a) {
    var _a;
    (_a = m.onAbort) == null ? void 0 : _a.call(m, a);
    a = `Aborted(${a})`;
    p(a);
    ja = true;
    a += ". Build with -sASSERTIONS for more info.";
    na && ua();
    a = new WebAssembly.RuntimeError(a);
    ma == null ? void 0 : ma(a);
    throw a;
  }
  var va;
  async function wa(a) {
    if (!ia) try {
      var b = await ea(a);
      return new Uint8Array(b);
    } catch (e) {
    }
    if (a == va && ia) a = new Uint8Array(ia);
    else if (fa) a = fa(a);
    else throw "both async and sync fetching of the wasm failed";
    return a;
  }
  async function xa(a, b) {
    try {
      var c = await wa(a);
      return await WebAssembly.instantiate(c, b);
    } catch (d) {
      p(`failed to asynchronously prepare wasm: ${d}`), D(d);
    }
  }
  async function ya(a) {
    var b = va;
    if (!ia) try {
      var c = fetch(b, { credentials: "same-origin" });
      return await WebAssembly.instantiateStreaming(c, a);
    } catch (d) {
      p(`wasm streaming compile failed: ${d}`), p("falling back to ArrayBuffer instantiation");
    }
    return xa(b, a);
  }
  class za {
    constructor(a) {
      __publicField(this, "name", "ExitStatus");
      this.message = `Program terminated with exit(${a})`;
      this.status = a;
    }
  }
  var t, y, B, q, ra, sa, qa, z, ta, v, Aa = (a) => {
    for (; 0 < a.length; ) a.shift()(m);
  }, Ba = [], Ca = [], Da = () => {
    var a = m.preRun.shift();
    Ca.push(a);
  }, Ea = true, Fa = (a, b) => {
    for (var c = 0, d = a.length - 1; 0 <= d; d--) {
      var e = a[d];
      "." === e ? a.splice(d, 1) : ".." === e ? (a.splice(d, 1), c++) : c && (a.splice(d, 1), c--);
    }
    if (b) for (; c; c--) a.unshift("..");
    return a;
  }, Ga = (a) => {
    var b = "/" === a.charAt(0), c = "/" === a.slice(-1);
    (a = Fa(a.split("/").filter((d) => !!d), !b).join("/")) || b || (a = ".");
    a && c && (a += "/");
    return (b ? "/" : "") + a;
  }, Ha = (a) => {
    var b = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(a).slice(1);
    a = b[0];
    b = b[1];
    if (!a && !b) return ".";
    b && (b = b.slice(0, -1));
    return a + b;
  }, Ia = (a) => a && a.match(/([^\/]+|\/)\/*$/)[1], Ja = () => (a) => (crypto.getRandomValues(a), 0), Ka = (a) => (Ka = Ja())(a), La = (...a) => {
    for (var b = "", c = false, d = a.length - 1; -1 <= d && !c; d--) {
      c = 0 <= d ? a[d] : "/";
      if ("string" != typeof c) throw new TypeError("Arguments to path.resolve must be strings");
      if (!c) return "";
      b = c + "/" + b;
      c = "/" === c.charAt(0);
    }
    b = Fa(b.split("/").filter((e) => !!e), !c).join("/");
    return (c ? "/" : "") + b || ".";
  }, Ma = new TextDecoder(), Na = (a, b, c, d) => {
    c = b + c;
    if (d) return c;
    for (; a[b] && !(b >= c); ) ++b;
    return b;
  }, Oa = (a) => {
    var b = Na(a, 0);
    return Ma.decode(a.buffer ? a.subarray(0, b) : new Uint8Array(a.slice(0, b)));
  }, Pa = [], Qa = (a) => {
    for (var b = 0, c = 0; c < a.length; ++c) {
      var d = a.charCodeAt(c);
      127 >= d ? b++ : 2047 >= d ? b += 2 : 55296 <= d && 57343 >= d ? (b += 4, ++c) : b += 3;
    }
    return b;
  }, G = (a, b, c, d) => {
    if (!(0 < d)) return 0;
    var e = c;
    d = c + d - 1;
    for (var f = 0; f < a.length; ++f) {
      var g = a.codePointAt(f);
      if (127 >= g) {
        if (c >= d) break;
        b[c++] = g;
      } else if (2047 >= g) {
        if (c + 1 >= d) break;
        b[c++] = 192 | g >> 6;
        b[c++] = 128 | g & 63;
      } else if (65535 >= g) {
        if (c + 2 >= d) break;
        b[c++] = 224 | g >> 12;
        b[c++] = 128 | g >> 6 & 63;
        b[c++] = 128 | g & 63;
      } else {
        if (c + 3 >= d) break;
        b[c++] = 240 | g >> 18;
        b[c++] = 128 | g >> 12 & 63;
        b[c++] = 128 | g >> 6 & 63;
        b[c++] = 128 | g & 63;
        f++;
      }
    }
    b[c] = 0;
    return c - e;
  }, Ra = (a) => {
    var b = Array(Qa(a) + 1);
    a = G(a, b, 0, b.length);
    b.length = a;
    return b;
  }, Sa = [];
  function Ta(a, b) {
    Sa[a] = { input: [], output: [], Na: b };
    Ua(a, Va);
  }
  var Va = { open(a) {
    var b = Sa[a.node.bb];
    if (!b) throw new H(43);
    a.sa = b;
    a.seekable = false;
  }, close(a) {
    a.sa.Na.Za(a.sa);
  }, Za(a) {
    a.sa.Na.Za(a.sa);
  }, read(a, b, c, d) {
    if (!a.sa || !a.sa.Na.vb) throw new H(60);
    for (var e = 0, f = 0; f < d; f++) {
      try {
        var g = a.sa.Na.vb(a.sa);
      } catch (k) {
        throw new H(29);
      }
      if (void 0 === g && 0 === e) throw new H(6);
      if (null === g || void 0 === g) break;
      e++;
      b[c + f] = g;
    }
    e && (a.node.La = Date.now());
    return e;
  }, write(a, b, c, d) {
    if (!a.sa || !a.sa.Na.rb) throw new H(60);
    try {
      for (var e = 0; e < d; e++) a.sa.Na.rb(a.sa, b[c + e]);
    } catch (f) {
      throw new H(29);
    }
    d && (a.node.Ca = a.node.Ba = Date.now());
    return e;
  } }, Wa = { vb() {
    var _a;
    a: {
      if (!Pa.length) {
        var a = null;
        ((_a = globalThis.window) == null ? void 0 : _a.prompt) && (a = window.prompt("Input: "), null !== a && (a += "\n"));
        if (!a) {
          a = null;
          break a;
        }
        Pa = Ra(a);
      }
      a = Pa.shift();
    }
    return a;
  }, rb(a, b) {
    null === b || 10 === b ? (ha(Oa(a.output)), a.output = []) : 0 != b && a.output.push(b);
  }, Za(a) {
    var _a;
    0 < ((_a = a.output) == null ? void 0 : _a.length) && (ha(Oa(a.output)), a.output = []);
  }, Tb() {
    return { lc: 25856, nc: 5, kc: 191, mc: 35387, jc: [3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
  }, Ub() {
    return 0;
  }, Vb() {
    return [
      24,
      80
    ];
  } }, Xa = { rb(a, b) {
    null === b || 10 === b ? (p(Oa(a.output)), a.output = []) : 0 != b && a.output.push(b);
  }, Za(a) {
    var _a;
    0 < ((_a = a.output) == null ? void 0 : _a.length) && (p(Oa(a.output)), a.output = []);
  } }, I = { Ka: null, Ma() {
    return I.createNode(null, "/", 16895, 0);
  }, createNode(a, b, c, d) {
    var _a;
    if (24576 === (c & 61440) || 4096 === (c & 61440)) throw new H(63);
    I.Ka || (I.Ka = { dir: { node: { Ha: I.oa.Ha, Ia: I.oa.Ia, $a: I.oa.$a, gb: I.oa.gb, Db: I.oa.Db, kb: I.oa.kb, ib: I.oa.ib, hb: I.oa.hb, jb: I.oa.jb }, stream: { Ja: I.pa.Ja } }, file: { node: { Ha: I.oa.Ha, Ia: I.oa.Ia }, stream: {
      Ja: I.pa.Ja,
      read: I.pa.read,
      write: I.pa.write,
      ob: I.pa.ob,
      zb: I.pa.zb
    } }, link: { node: { Ha: I.oa.Ha, Ia: I.oa.Ia, Ta: I.oa.Ta }, stream: {} }, tb: { node: { Ha: I.oa.Ha, Ia: I.oa.Ia }, stream: Ya } });
    c = Za(a, b, c, d);
    J(c.mode) ? (c.oa = I.Ka.dir.node, c.pa = I.Ka.dir.stream, c.ra = {}) : 32768 === (c.mode & 61440) ? (c.oa = I.Ka.file.node, c.pa = I.Ka.file.stream, c.za = 0, c.ra = (_a = I.Mb) != null ? _a : I.Mb = new Uint8Array(0)) : 40960 === (c.mode & 61440) ? (c.oa = I.Ka.link.node, c.pa = I.Ka.link.stream) : 8192 === (c.mode & 61440) && (c.oa = I.Ka.tb.node, c.pa = I.Ka.tb.stream);
    c.La = c.Ca = c.Ba = Date.now();
    a && (a.ra[b] = c, a.La = a.Ca = a.Ba = c.La);
    return c;
  }, oa: {
    Ha(a) {
      var b = {};
      b.Jb = 8192 === (a.mode & 61440) ? a.id : 1;
      b.Rb = a.id;
      b.mode = a.mode;
      b.Zb = 1;
      b.uid = 0;
      b.Pb = 0;
      b.bb = a.bb;
      J(a.mode) ? b.size = 4096 : 32768 === (a.mode & 61440) ? b.size = a.za : 40960 === (a.mode & 61440) ? b.size = a.link.length : b.size = 0;
      b.La = new Date(a.La);
      b.Ca = new Date(a.Ca);
      b.Ba = new Date(a.Ba);
      b.Gb = 4096;
      b.Hb = Math.ceil(b.size / b.Gb);
      return b;
    },
    Ia(a, b) {
      for (var c of ["mode", "atime", "mtime", "ctime"]) null != b[c] && (a[c] = b[c]);
      void 0 !== b.size && (b = b.size, a.za != b && (c = a.ra, a.ra = new Uint8Array(b), a.ra.set(c.subarray(
        0,
        Math.min(b, a.za)
      )), a.za = b));
    },
    $a() {
      I.lb || (I.lb = new H(44), I.lb.stack = "<generic error, no stack>");
      throw I.lb;
    },
    gb(a, b, c, d) {
      return I.createNode(a, b, c, d);
    },
    Db(a, b, c) {
      try {
        var d = K(b, c);
      } catch (f) {
      }
      if (d) {
        if (J(a.mode)) for (var e in d.ra) throw new H(55);
        $a(d);
      }
      delete a.parent.ra[a.name];
      b.ra[c] = a;
      a.name = c;
      b.Ba = b.Ca = a.parent.Ba = a.parent.Ca = Date.now();
    },
    kb(a, b) {
      delete a.ra[b];
      a.Ba = a.Ca = Date.now();
    },
    ib(a, b) {
      var c = K(a, b), d;
      for (d in c.ra) throw new H(55);
      delete a.ra[b];
      a.Ba = a.Ca = Date.now();
    },
    hb(a) {
      return [".", "..", ...Object.keys(a.ra)];
    },
    jb(a, b, c) {
      a = I.createNode(a, b, 41471, 0);
      a.link = c;
      return a;
    },
    Ta(a) {
      if (40960 !== (a.mode & 61440)) throw new H(28);
      return a.link;
    }
  }, pa: { read(a, b, c, d, e) {
    if (e >= a.node.za) return 0;
    d = Math.min(a.node.za - e, d);
    b.set(a.node.ra.subarray(e, e + d), c);
    return d;
  }, write(a, b, c, d, e, f) {
    b.buffer === q.buffer && (f = false);
    if (!d) return 0;
    a = a.node;
    a.Ca = a.Ba = Date.now();
    if (f) a.ra = b.subarray(c, c + d), a.za = d;
    else if (0 === a.za && 0 === e) a.ra = b.slice(c, c + d), a.za = d;
    else {
      f = e + d;
      var g = a.ra.length;
      g >= f || (f = Math.max(f, g * (1048576 > g ? 2 : 1.125) >>> 0), g && (f = Math.max(
        f,
        256
      )), g = a.ra.subarray(0, a.za), a.ra = new Uint8Array(f), a.ra.set(g));
      a.ra.set(b.subarray(c, c + d), e);
      a.za = Math.max(a.za, e + d);
    }
    return d;
  }, Ja(a, b, c) {
    1 === c ? b += a.position : 2 === c && 32768 === (a.node.mode & 61440) && (b += a.node.za);
    if (0 > b) throw new H(28);
    return b;
  }, ob(a, b, c, d, e) {
    if (32768 !== (a.node.mode & 61440)) throw new H(43);
    a = a.node.ra;
    if (e & 2 || a.buffer !== q.buffer) {
      d = true;
      D();
      e = void 0;
      if (!e) throw new H(48);
      if (a) {
        if (0 < c || c + b < a.length) a.subarray ? a = a.subarray(c, c + b) : a = Array.prototype.slice.call(a, c, c + b);
        q.set(a, e);
      }
    } else d = false, e = a.byteOffset;
    return { ta: e, ic: d };
  }, zb(a, b, c, d) {
    I.pa.write(a, b, 0, d, c, false);
    return 0;
  } } }, ab = (a, b) => {
    var c = 0;
    a && (c |= 365);
    b && (c |= 146);
    return c;
  }, bb = async (a) => {
    a = await ea(a);
    return new Uint8Array(a);
  }, L = 0, cb = null, db = () => {
    var _a;
    L--;
    (_a = m.monitorRunDependencies) == null ? void 0 : _a.call(m, L);
    if (0 == L && cb) {
      var a = cb;
      cb = null;
      a();
    }
  }, eb = () => {
    var _a;
    L++;
    (_a = m.monitorRunDependencies) == null ? void 0 : _a.call(m, L);
  }, fb = [], gb = async (a, b) => {
    "undefined" != typeof Browser && Browser.pc();
    for (var c of fb) if (c.canHandle(b)) return c.handle(a, b);
    return a;
  }, hb = null, ib = {}, jb = [], kb = 1, N = null, lb = false, mb = true, H = class {
    constructor(a) {
      __publicField(this, "name", "ErrnoError");
      this.qa = a;
    }
  }, nb = class {
    constructor() {
      __publicField(this, "Da", {});
      __publicField(this, "node", null);
    }
    get flags() {
      return this.Da.flags;
    }
    set flags(a) {
      this.Da.flags = a;
    }
    get position() {
      return this.Da.position;
    }
    set position(a) {
      this.Da.position = a;
    }
  }, ob = class {
    constructor(a, b, c, d) {
      __publicField(this, "oa", {});
      __publicField(this, "pa", {});
      __publicField(this, "Va", null);
      a || (a = this);
      this.parent = a;
      this.Ma = a.Ma;
      this.id = kb++;
      this.name = b;
      this.mode = c;
      this.bb = d;
      this.La = this.Ca = this.Ba = Date.now();
    }
    get read() {
      return 365 === (this.mode & 365);
    }
    set read(a) {
      a ? this.mode |= 365 : this.mode &= -366;
    }
    get write() {
      return 146 === (this.mode & 146);
    }
    set write(a) {
      a ? this.mode |= 146 : this.mode &= -147;
    }
    get Xb() {
      return J(this.mode);
    }
    get Wb() {
      return 8192 === (this.mode & 61440);
    }
  };
  function O(a, b = {}) {
    var _a;
    if (!a) throw new H(44);
    (_a = b.mb) != null ? _a : b.mb = true;
    "/" === a.charAt(0) || (a = "//" + a);
    var c = 0;
    a: for (; 40 > c; c++) {
      a = a.split("/").filter((k) => !!k);
      for (var d = hb, e = "/", f = 0; f < a.length; f++) {
        var g = f === a.length - 1;
        if (g && b.parent) break;
        if ("." !== a[f]) if (".." === a[f]) if (e = Ha(e), d === d.parent) {
          a = e + "/" + a.slice(f + 1).join("/");
          c--;
          continue a;
        } else d = d.parent;
        else {
          e = Ga(e + "/" + a[f]);
          try {
            d = K(d, a[f]);
          } catch (k) {
            if (44 === (k == null ? void 0 : k.qa) && g && b.$b) return { path: e };
            throw k;
          }
          !d.Va || g && !b.mb || (d = d.Va.root);
          if (40960 === (d.mode & 61440) && (!g || b.Ra)) {
            if (!d.oa.Ta) throw new H(52);
            d = d.oa.Ta(d);
            "/" === d.charAt(0) || (d = Ha(e) + "/" + d);
            a = d + "/" + a.slice(f + 1).join("/");
            continue a;
          }
        }
      }
      return { path: e, node: d };
    }
    throw new H(32);
  }
  function pb(a) {
    for (var b; ; ) {
      if (a === a.parent) return a = a.Ma.yb, b ? "/" !== a[a.length - 1] ? `${a}/${b}` : a + b : a;
      b = b ? `${a.name}/${b}` : a.name;
      a = a.parent;
    }
  }
  function qb(a, b) {
    for (var c = 0, d = 0; d < b.length; d++) c = (c << 5) - c + b.charCodeAt(d) | 0;
    return (a + c >>> 0) % N.length;
  }
  function $a(a) {
    var b = qb(a.parent.id, a.name);
    if (N[b] === a) N[b] = a.Wa;
    else for (b = N[b]; b; ) {
      if (b.Wa === a) {
        b.Wa = a.Wa;
        break;
      }
      b = b.Wa;
    }
  }
  function K(a, b) {
    var c = J(a.mode) ? (c = rb(a, "x")) ? c : a.oa.$a ? 0 : 2 : 54;
    if (c) throw new H(c);
    for (c = N[qb(a.id, b)]; c; c = c.Wa) {
      var d = c.name;
      if (c.parent.id === a.id && d === b) return c;
    }
    return a.oa.$a(a, b);
  }
  function Za(a, b, c, d) {
    a = new ob(a, b, c, d);
    b = qb(a.parent.id, a.name);
    a.Wa = N[b];
    return N[b] = a;
  }
  function J(a) {
    return 16384 === (a & 61440);
  }
  function rb(a, b) {
    return mb ? 0 : b.includes("r") && !(a.mode & 292) || b.includes("w") && !(a.mode & 146) || b.includes("x") && !(a.mode & 73) ? 2 : 0;
  }
  function sb(a, b) {
    if (!J(a.mode)) return 54;
    try {
      return K(a, b), 20;
    } catch (c) {
    }
    return rb(a, "wx");
  }
  function tb(a, b, c) {
    try {
      var d = K(a, b);
    } catch (e) {
      return e.qa;
    }
    if (a = rb(a, "wx")) return a;
    if (c) {
      if (!J(d.mode)) return 54;
      if (d === d.parent || "/" === pb(d)) return 10;
    } else if (J(d.mode)) return 31;
    return 0;
  }
  function vb(a, b) {
    if (!a) throw new H(b);
    return a;
  }
  function P(a) {
    a = jb[a];
    if (!a) throw new H(8);
    return a;
  }
  function wb(a, b = -1) {
    a = Object.assign(new nb(), a);
    if (-1 == b) a: {
      for (b = 0; 4096 >= b; b++) if (!jb[b]) break a;
      throw new H(33);
    }
    a.Pa = b;
    return jb[b] = a;
  }
  function xb(a, b = -1) {
    var _a, _b;
    a = wb(a, b);
    (_b = (_a = a.pa) == null ? void 0 : _a.oc) == null ? void 0 : _b.call(_a, a);
    return a;
  }
  function yb(a, b, c) {
    var d = a == null ? void 0 : a.pa.Ia;
    a = d ? a : b;
    d != null ? d : d = b.oa.Ia;
    vb(d, 63);
    d(a, c);
  }
  var Ya = { open(a) {
    var _a, _b;
    a.pa = ib[a.node.bb].pa;
    (_b = (_a = a.pa).open) == null ? void 0 : _b.call(_a, a);
  }, Ja() {
    throw new H(70);
  } };
  function Ua(a, b) {
    ib[a] = { pa: b };
  }
  function zb(a, b) {
    var c = "/" === b;
    if (c && hb) throw new H(10);
    if (!c && b) {
      var d = O(b, { mb: false });
      b = d.path;
      d = d.node;
      if (d.Va) throw new H(10);
      if (!J(d.mode)) throw new H(54);
    }
    b = { type: a, qc: {}, yb: b, Yb: [] };
    a = a.Ma(b);
    a.Ma = b;
    b.root = a;
    c ? hb = a : d && (d.Va = b, d.Ma && d.Ma.Yb.push(b));
  }
  function Ab(a, b, c) {
    var d = O(a, { parent: true }).node;
    a = Ia(a);
    if (!a) throw new H(28);
    if ("." === a || ".." === a) throw new H(20);
    var e = sb(d, a);
    if (e) throw new H(e);
    if (!d.oa.gb) throw new H(63);
    return d.oa.gb(d, a, b, c);
  }
  function Bb(a, b = 438) {
    return Ab(a, b & 4095 | 32768, 0);
  }
  function Q(a, b = 511) {
    return Ab(a, b & 1023 | 16384, 0);
  }
  function Cb(a, b, c) {
    "undefined" == typeof c && (c = b, b = 438);
    return Ab(a, b | 8192, c);
  }
  function Db(a, b) {
    if (!La(a)) throw new H(44);
    var c = O(b, { parent: true }).node;
    if (!c) throw new H(44);
    b = Ia(b);
    var d = sb(c, b);
    if (d) throw new H(d);
    if (!c.oa.jb) throw new H(63);
    c.oa.jb(c, b, a);
  }
  function Eb(a) {
    var b = O(a, { parent: true }).node;
    a = Ia(a);
    var c = K(b, a), d = tb(b, a, true);
    if (d) throw new H(d);
    if (!b.oa.ib) throw new H(63);
    if (c.Va) throw new H(10);
    b.oa.ib(b, a);
    $a(c);
  }
  function Fb(a) {
    var b = O(a, { parent: true }).node;
    if (!b) throw new H(44);
    a = Ia(a);
    var c = K(b, a), d = tb(b, a, false);
    if (d) throw new H(d);
    if (!b.oa.kb) throw new H(63);
    if (c.Va) throw new H(10);
    b.oa.kb(b, a);
    $a(c);
  }
  function Gb(a, b) {
    a = O(a, { Ra: !b }).node;
    return vb(a.oa.Ha, 63)(a);
  }
  function Hb(a, b, c, d) {
    yb(a, b, { mode: c & 4095 | b.mode & -4096, Ba: Date.now(), Kb: d });
  }
  function Ib(a, b) {
    a = "string" == typeof a ? O(a, { Ra: true }).node : a;
    Hb(null, a, b);
  }
  function Jb(a, b, c) {
    if (J(b.mode)) throw new H(31);
    if (32768 !== (b.mode & 61440)) throw new H(28);
    var d = rb(b, "w");
    if (d) throw new H(d);
    yb(a, b, { size: c, timestamp: Date.now() });
  }
  function Kb(a, b, c = 438) {
    if ("" === a) throw new H(44);
    if ("string" == typeof b) {
      var d = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 }[b];
      if ("undefined" == typeof d) throw Error(`Unknown file open mode: ${b}`);
      b = d;
    }
    c = b & 64 ? c & 4095 | 32768 : 0;
    if ("object" == typeof a) d = a;
    else {
      var e = a.endsWith("/");
      var f = O(a, { Ra: !(b & 131072), $b: true });
      d = f.node;
      a = f.path;
    }
    f = false;
    if (b & 64) if (d) {
      if (b & 128) throw new H(20);
    } else {
      if (e) throw new H(31);
      d = Ab(a, c | 511, 0);
      f = true;
    }
    if (!d) throw new H(44);
    8192 === (d.mode & 61440) && (b &= -513);
    if (b & 65536 && !J(d.mode)) throw new H(54);
    if (!f && (d ? 40960 === (d.mode & 61440) ? e = 32 : (e = ["r", "w", "rw"][b & 3], b & 512 && (e += "w"), e = J(d.mode) && ("r" !== e || b & 576) ? 31 : rb(d, e)) : e = 44, e)) throw new H(e);
    b & 512 && !f && (e = d, e = "string" == typeof e ? O(e, { Ra: true }).node : e, Jb(null, e, 0));
    b = wb({ node: d, path: pb(d), flags: b & -131713, seekable: true, position: 0, pa: d.pa, hc: [], error: false });
    b.pa.open && b.pa.open(b);
    f && Ib(d, c & 511);
    return b;
  }
  function Lb(a) {
    if (null === a.Pa) throw new H(8);
    a.Sa && (a.Sa = null);
    try {
      a.pa.close && a.pa.close(a);
    } catch (b) {
      throw b;
    } finally {
      jb[a.Pa] = null;
    }
    a.Pa = null;
  }
  function Mb(a, b, c) {
    if (null === a.Pa) throw new H(8);
    if (!a.seekable || !a.pa.Ja) throw new H(70);
    if (0 != c && 1 != c && 2 != c) throw new H(28);
    a.position = a.pa.Ja(a, b, c);
    a.hc = [];
    return a.position;
  }
  function Nb(a, b, c, d, e, f) {
    if (0 > d || 0 > e) throw new H(28);
    if (null === a.Pa) throw new H(8);
    if (0 === (a.flags & 2097155)) throw new H(8);
    if (J(a.node.mode)) throw new H(31);
    if (!a.pa.write) throw new H(28);
    a.seekable && a.flags & 1024 && Mb(a, 0, 2);
    var g = "undefined" != typeof e;
    if (!g) e = a.position;
    else if (!a.seekable) throw new H(70);
    b = a.pa.write(a, b, c, d, e, f);
    g || (a.position += b);
    return b;
  }
  function Ob(a, b) {
    a = "string" == typeof a ? a : pb(a);
    for (b = b.split("/").reverse(); b.length; ) {
      var c = b.pop();
      if (c) {
        var d = Ga(a + "/" + c);
        try {
          Q(d);
        } catch (e) {
          if (20 != e.qa) throw e;
        }
        a = d;
      }
    }
    return d;
  }
  function Pb(a, b, c, d) {
    a = Ga(("string" == typeof a ? a : pb(a)) + "/" + b);
    return Bb(a, ab(c, d));
  }
  function Qb(a, b, c, d, e, f) {
    var g = b;
    a && (a = "string" == typeof a ? a : pb(a), g = b ? Ga(a + "/" + b) : a);
    a = ab(d, e);
    g = Bb(g, a);
    c && ("string" == typeof c && (c = Ra(c)), c.subarray || (c = new Uint8Array(c)), Ib(g, a | 146), b = Kb(g, 577), Nb(b, c, 0, c.length, 0, f), Lb(b), Ib(g, a));
  }
  function R(a, b, c, d) {
    var _a;
    a = Ga(("string" == typeof a ? a : pb(a)) + "/" + b);
    b = ab(!!c, !!d);
    (_a = R.xb) != null ? _a : R.xb = 64;
    var e = R.xb++ << 8 | 0;
    Ua(e, { open(f) {
      f.seekable = false;
    }, close() {
      var _a2;
      ((_a2 = d == null ? void 0 : d.buffer) == null ? void 0 : _a2.length) && d(10);
    }, read(f, g, k, n) {
      for (var h = 0, l = 0; l < n; l++) {
        try {
          var r = c();
        } catch (x) {
          throw new H(29);
        }
        if (void 0 === r && 0 === h) throw new H(6);
        if (null === r || void 0 === r) break;
        h++;
        g[k + l] = r;
      }
      h && (f.node.La = Date.now());
      return h;
    }, write(f, g, k, n) {
      for (var h = 0; h < n; h++) try {
        d(g[k + h]);
      } catch (l) {
        throw new H(29);
      }
      n && (f.node.Ca = f.node.Ba = Date.now());
      return h;
    } });
    return Cb(
      a,
      b,
      e
    );
  }
  function Rb(a) {
    if (!(a.Wb || a.Xb || a.link || a.ra)) if (globalThis.XMLHttpRequest) D("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
    else try {
      a.ra = fa(a.url);
    } catch (b) {
      throw new H(29);
    }
  }
  function Sb(a, b, c, d, e) {
    class f {
      constructor() {
        __publicField(this, "qb", false);
        __publicField(this, "Da", []);
        __publicField(this, "pb");
        __publicField(this, "Bb", 0);
        __publicField(this, "Ab", 0);
      }
      get(h) {
        if (!(h > this.length - 1 || 0 > h)) {
          var l = h % this.Fb;
          return this.pb(h / this.Fb | 0)[l];
        }
      }
      fc(h) {
        this.pb = h;
      }
      Eb() {
        var h = new XMLHttpRequest();
        h.open("HEAD", c, false);
        h.send(null);
        200 <= h.status && 300 > h.status || 304 === h.status || D("Couldn't load " + c + ". Status: " + h.status);
        var l = Number(h.getResponseHeader("Content-length")), r, x = (r = h.getResponseHeader("Accept-Ranges")) && "bytes" === r;
        h = (r = h.getResponseHeader("Content-Encoding")) && "gzip" === r;
        var u = 1048576;
        x || (u = l);
        var w = this;
        w.fc((A) => {
          var E = A * u, M = (A + 1) * u - 1;
          M = Math.min(M, l - 1);
          if ("undefined" == typeof w.Da[A]) {
            var F = w.Da;
            E > M && D("invalid range (" + E + ", " + M + ") or no bytes requested!");
            M > l - 1 && D("only " + l + " bytes available! programmer error!");
            var C = new XMLHttpRequest();
            C.open("GET", c, false);
            l !== u && C.setRequestHeader("Range", "bytes=" + E + "-" + M);
            C.responseType = "arraybuffer";
            C.overrideMimeType && C.overrideMimeType("text/plain; charset=x-user-defined");
            C.send(null);
            200 <= C.status && 300 > C.status || 304 === C.status || D("Couldn't load " + c + ". Status: " + C.status);
            E = void 0 !== C.response ? new Uint8Array(C.response || []) : Ra(C.responseText || "");
            F[A] = E;
          }
          "undefined" == typeof w.Da[A] && D("doXHR failed!");
          return w.Da[A];
        });
        if (h || !l) u = l = 1, u = l = this.pb(0).length, ha("LazyFiles on gzip forces download of the whole file when length is accessed");
        this.Bb = l;
        this.Ab = u;
        this.qb = true;
      }
      get length() {
        this.qb || this.Eb();
        return this.Bb;
      }
      get Fb() {
        this.qb || this.Eb();
        return this.Ab;
      }
    }
    if (globalThis.XMLHttpRequest) {
      aa || D("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
      var g = new f();
      var k = void 0;
    } else k = c, g = void 0;
    var n = Pb(a, b, d, e);
    g ? n.ra = g : k && (n.ra = null, n.url = k);
    Object.defineProperties(n, { za: { get: function() {
      return this.ra.length;
    } } });
    a = {};
    for (const [h, l] of Object.entries(n.pa)) a[h] = (...r) => {
      Rb(n);
      return l(...r);
    };
    a.read = (h, l, r, x, u) => {
      Rb(n);
      h = h.node.ra;
      if (u >= h.length) l = 0;
      else {
        x = Math.min(h.length - u, x);
        if (h.slice) for (var w = 0; w < x; w++) l[r + w] = h[u + w];
        else for (w = 0; w < x; w++) l[r + w] = h.get(u + w);
        l = x;
      }
      return l;
    };
    a.ob = () => {
      Rb(n);
      D();
      throw new H(48);
    };
    n.pa = a;
    return n;
  }
  var S = {}, T = (a, b, c) => a ? Ma.decode(v.subarray(a, Na(v, a, b, c))) : "";
  function U(a, b, c) {
    if ("/" === b.charAt(0)) return b;
    a = -100 === a ? "/" : P(a).path;
    if (0 == b.length) {
      if (!c) throw new H(44);
      return a;
    }
    return a + "/" + b;
  }
  function Tb(a, b) {
    z[a >> 2] = b.Jb;
    z[a + 4 >> 2] = b.mode;
    z[a + 8 >> 2] = b.Zb;
    z[a + 12 >> 2] = b.uid;
    z[a + 16 >> 2] = b.Pb;
    z[a + 20 >> 2] = b.bb;
    B[a + 24 >> 3] = BigInt(b.size);
    y[a + 32 >> 2] = 4096;
    y[a + 36 >> 2] = b.Hb;
    var c = b.La.getTime(), d = b.Ca.getTime(), e = b.Ba.getTime();
    B[a + 40 >> 3] = BigInt(Math.floor(c / 1e3));
    z[a + 48 >> 2] = c % 1e3 * 1e6;
    B[a + 56 >> 3] = BigInt(Math.floor(d / 1e3));
    z[a + 64 >> 2] = d % 1e3 * 1e6;
    B[a + 72 >> 3] = BigInt(Math.floor(e / 1e3));
    z[a + 80 >> 2] = e % 1e3 * 1e6;
    B[a + 88 >> 3] = BigInt(b.Rb);
    return 0;
  }
  var Ub = void 0, V = () => {
    var a = y[+Ub >> 2];
    Ub += 4;
    return a;
  }, W = (a) => {
    for (var b = ""; ; ) {
      var c = v[a++];
      if (!c) return b;
      b += String.fromCharCode(c);
    }
  }, Vb = {}, Wb = {}, Xb = {}, X = class extends Error {
    constructor(a) {
      super(a);
      this.name = "BindingError";
    }
  }, Yb = (a) => {
    throw new X(a);
  };
  function Zb(a, b, c = {}) {
    var d = b.name;
    if (!a) throw new X(`type "${d}" must have a positive integer typeid pointer`);
    if (Wb.hasOwnProperty(a)) {
      if (c.Qb) return;
      throw new X(`Cannot register type '${d}' twice`);
    }
    Wb[a] = b;
    delete Xb[a];
    Vb.hasOwnProperty(a) && (b = Vb[a], delete Vb[a], b.forEach((e) => e()));
  }
  function Y(a, b, c = {}) {
    return Zb(a, b, c);
  }
  var $b = (a, b, c) => {
    switch (b) {
      case 1:
        return c ? (d) => q[d] : (d) => v[d];
      case 2:
        return c ? (d) => t[d >> 1] : (d) => qa[d >> 1];
      case 4:
        return c ? (d) => y[d >> 2] : (d) => z[d >> 2];
      case 8:
        return c ? (d) => B[d >> 3] : (d) => ta[d >> 3];
      default:
        throw new TypeError(`invalid integer width (${b}): ${a}`);
    }
  }, ac = (a) => {
    throw new X(a.na.va.ua.name + " instance already deleted");
  }, bc = false, cc = () => {
  }, dc = (a) => {
    if (!globalThis.FinalizationRegistry) return dc = (b) => b, a;
    bc = new FinalizationRegistry((b) => {
      b = b.na;
      --b.count.value;
      0 === b.count.value && (b.xa ? b.Ea.Qa(b.xa) : b.va.ua.Qa(b.ta));
    });
    dc = (b) => {
      var c = b.na;
      c.xa && bc.register(b, { na: c }, b);
      return b;
    };
    cc = (b) => {
      bc.unregister(b);
    };
    return dc(a);
  }, ec = [];
  function fc() {
  }
  var gc = (a, b) => Object.defineProperty(b, "name", { value: a }), hc = {}, ic = (a, b, c) => {
    if (void 0 === a[b].wa) {
      var d = a[b];
      a[b] = function(...e) {
        if (!a[b].wa.hasOwnProperty(e.length)) throw new X(`Function '${c}' called with an invalid number of arguments (${e.length}) - expects one of (${a[b].wa})!`);
        return a[b].wa[e.length].apply(this, e);
      };
      a[b].wa = [];
      a[b].wa[d.Xa] = d;
    }
  }, jc = (a, b, c) => {
    if (m.hasOwnProperty(a)) {
      if (void 0 === c || void 0 !== m[a].wa && void 0 !== m[a].wa[c]) throw new X(`Cannot register public name '${a}' twice`);
      ic(
        m,
        a,
        a
      );
      if (m[a].wa.hasOwnProperty(c)) throw new X(`Cannot register multiple overloads of a function with the same number of arguments (${c})!`);
      m[a].wa[c] = b;
    } else m[a] = b, m[a].Xa = c;
  }, kc = (a) => {
    a = a.replace(/[^a-zA-Z0-9_]/g, "$");
    var b = a.charCodeAt(0);
    return 48 <= b && 57 >= b ? `_${a}` : a;
  };
  function lc(a, b, c, d, e, f, g, k) {
    this.name = a;
    this.constructor = b;
    this.Ua = c;
    this.Qa = d;
    this.Aa = e;
    this.Nb = f;
    this.cb = g;
    this.Lb = k;
    this.bc = [];
  }
  var mc = (a, b, c) => {
    for (; b !== c; ) {
      if (!b.cb) throw new X(`Expected null or instance of ${c.name}, got an instance of ${b.name}`);
      a = b.cb(a);
      b = b.Aa;
    }
    return a;
  }, nc = (a) => {
    if (null === a) return "null";
    var b = typeof a;
    return "object" === b || "array" === b || "function" === b ? a.toString() : "" + a;
  };
  function oc(a, b) {
    if (null === b) {
      if (this.nb) throw new X(`null is not a valid ${this.name}`);
      return 0;
    }
    if (!b.na) throw new X(`Cannot pass "${nc(b)}" as a ${this.name}`);
    if (!b.na.ta) throw new X(`Cannot pass deleted object as a pointer of type ${this.name}`);
    return mc(b.na.ta, b.na.va.ua, this.ua);
  }
  function pc(a, b) {
    if (null === b) {
      if (this.nb) throw new X(`null is not a valid ${this.name}`);
      if (this.fb) {
        var c = this.cc();
        null !== a && a.push(this.Qa, c);
        return c;
      }
      return 0;
    }
    if (!b || !b.na) throw new X(`Cannot pass "${nc(b)}" as a ${this.name}`);
    if (!b.na.ta) throw new X(`Cannot pass deleted object as a pointer of type ${this.name}`);
    if (!this.eb && b.na.va.eb) throw new X(`Cannot convert argument of type ${b.na.Ea ? b.na.Ea.name : b.na.va.name} to parameter type ${this.name}`);
    c = mc(b.na.ta, b.na.va.ua, this.ua);
    if (this.fb) {
      if (void 0 === b.na.xa) throw new X("Passing raw pointer to smart pointer is illegal");
      switch (this.ec) {
        case 0:
          if (b.na.Ea === this) c = b.na.xa;
          else throw new X(`Cannot convert argument of type ${b.na.Ea ? b.na.Ea.name : b.na.va.name} to parameter type ${this.name}`);
          break;
        case 1:
          c = b.na.xa;
          break;
        case 2:
          if (b.na.Ea === this) c = b.na.xa;
          else {
            var d = b.clone();
            c = this.dc(c, qc(() => d["delete"]()));
            null !== a && a.push(this.Qa, c);
          }
          break;
        default:
          throw new X("Unsupported sharing policy");
      }
    }
    return c;
  }
  function rc(a, b) {
    if (null === b) {
      if (this.nb) throw new X(`null is not a valid ${this.name}`);
      return 0;
    }
    if (!b.na) throw new X(`Cannot pass "${nc(b)}" as a ${this.name}`);
    if (!b.na.ta) throw new X(`Cannot pass deleted object as a pointer of type ${this.name}`);
    if (b.na.va.eb) throw new X(`Cannot convert argument of type ${b.na.va.name} to parameter type ${this.name}`);
    return mc(b.na.ta, b.na.va.ua, this.ua);
  }
  function sc(a) {
    return this.ya(z[a >> 2]);
  }
  var tc = (a, b, c) => {
    if (b === c) return a;
    if (void 0 === c.Aa) return null;
    a = tc(a, b, c.Aa);
    return null === a ? null : c.Lb(a);
  }, uc = {}, vc = (a, b) => {
    if (void 0 === b) throw new X("ptr should not be undefined");
    for (; a.Aa; ) b = a.cb(b), a = a.Aa;
    return uc[b];
  }, wc = class extends Error {
    constructor(a) {
      super(a);
      this.name = "InternalError";
    }
  }, xc = (a, b) => {
    if (!b.va || !b.ta) throw new wc("makeClassHandle requires ptr and ptrType");
    if (!!b.Ea !== !!b.xa) throw new wc("Both smartPtrType and smartPtr must be specified");
    b.count = { value: 1 };
    return dc(Object.create(
      a,
      { na: { value: b, writable: true } }
    ));
  };
  function yc(a, b, c, d, e, f, g, k, n, h, l) {
    this.name = a;
    this.ua = b;
    this.nb = c;
    this.eb = d;
    this.fb = e;
    this.ac = f;
    this.ec = g;
    this.Cb = k;
    this.cc = n;
    this.dc = h;
    this.Qa = l;
    e || void 0 !== b.Aa ? this.Fa = pc : (this.Fa = d ? oc : rc, this.Ga = null);
  }
  var zc = (a, b, c) => {
    if (!m.hasOwnProperty(a)) throw new wc("Replacing nonexistent public symbol");
    void 0 !== m[a].wa && void 0 !== c ? m[a].wa[c] = b : (m[a] = b, m[a].Xa = c);
  }, Bc = (a, b) => {
    a = W(a);
    var c = Ac.get(b);
    if ("function" != typeof c) throw new X(`unknown function pointer with signature ${a}: ${b}`);
    return c;
  };
  class Cc extends Error {
  }
  var Ec = (a) => {
    a = Dc(a);
    var b = W(a);
    Z(a);
    return b;
  }, Fc = (a, b) => {
    function c(f) {
      e[f] || Wb[f] || (Xb[f] ? Xb[f].forEach(c) : (d.push(f), e[f] = true));
    }
    var d = [], e = {};
    b.forEach(c);
    throw new Cc(`${a}: ` + d.map(Ec).join([", "]));
  }, Hc = (a, b, c) => {
    function d(k) {
      k = c(k);
      if (k.length !== a.length) throw new wc("Mismatched type converter count");
      for (var n = 0; n < a.length; ++n) Y(a[n], k[n]);
    }
    a.forEach((k) => Xb[k] = b);
    var e = Array(b.length), f = [], g = 0;
    for (let [k, n] of b.entries()) Wb.hasOwnProperty(n) ? e[k] = Wb[n] : (f.push(n), Vb.hasOwnProperty(n) || (Vb[n] = []), Vb[n].push(() => {
      e[k] = Wb[n];
      ++g;
      g === f.length && d(e);
    }));
    0 === f.length && d(e);
  }, Ic = (a) => {
    for (; a.length; ) {
      var b = a.pop();
      a.pop()(b);
    }
  };
  function Jc(a) {
    for (var b = 1; b < a.length; ++b) if (null !== a[b] && void 0 === a[b].Ga) return true;
    return false;
  }
  function Kc(a, b, c, d, e, f) {
    var g = b.length;
    if (2 > g) throw new X("argTypes array size mismatch! Must at least get return value and 'this' types!");
    var k = null !== b[1] && null !== c, n = Jc(b);
    c = !b[0].wb;
    var h = b[0], l = b[1];
    d = [a, Yb, d, e, Ic, h.ya.bind(h), l == null ? void 0 : l.Fa.bind(l)];
    for (e = 2; e < g; ++e) h = b[e], d.push(h.Fa.bind(h));
    if (!n) for (e = k ? 1 : 2; e < b.length; ++e) null !== b[e].Ga && d.push(b[e].Ga);
    n = Jc(b);
    e = b.length - 2;
    l = [];
    h = ["fn"];
    k && h.push("thisWired");
    for (g = 0; g < e; ++g) l.push(`arg${g}`), h.push(`arg${g}Wired`);
    l = l.join(",");
    h = h.join(",");
    l = `return function (${l}) {
`;
    n && (l += "var destructors = [];\n");
    var r = n ? "destructors" : "null", x = "humanName throwBindingError invoker fn runDestructors fromRetWire toClassParamWire".split(" ");
    k && (l += `var thisWired = toClassParamWire(${r}, this);
`);
    for (g = 0; g < e; ++g) {
      var u = `toArg${g}Wire`;
      l += `var arg${g}Wired = ${u}(${r}, arg${g});
`;
      x.push(u);
    }
    l += (c || f ? "var rv = " : "") + `invoker(${h});
`;
    if (n) l += "runDestructors(destructors);\n";
    else for (g = k ? 1 : 2; g < b.length; ++g) f = 1 === g ? "thisWired" : "arg" + (g - 2) + "Wired", null !== b[g].Ga && (l += `${f}_dtor(${f});
`, x.push(`${f}_dtor`));
    c && (l += "var ret = fromRetWire(rv);\nreturn ret;\n");
    b = new Function(x, l + "}\n")(...d);
    return gc(a, b);
  }
  var Lc = (a, b) => {
    for (var c = [], d = 0; d < a; d++) c.push(z[b + 4 * d >> 2]);
    return c;
  }, Mc = (a) => {
    a = a.trim();
    const b = a.indexOf("(");
    return -1 === b ? a : a.slice(0, b);
  }, Nc = [], Oc = [0, 1, , 1, null, 1, true, 1, false, 1], Pc = [], Qc = (a) => {
    if (9 < a && 0 === --Oc[a + 1]) {
      var b = Oc[a];
      Oc[a] = void 0;
      var c = Pc[a];
      c && (Pc[a] = void 0, c(b));
      Nc.push(a);
    }
  }, Rc = (a) => {
    if (!a) throw new X(`Cannot use deleted val. handle = ${a}`);
    return Oc[a];
  }, qc = (a) => {
    switch (a) {
      case void 0:
        return 2;
      case null:
        return 4;
      case true:
        return 6;
      case false:
        return 8;
      default:
        const b = Nc.pop() || Oc.length;
        Oc[b] = a;
        Oc[b + 1] = 1;
        return b;
    }
  }, Sc = { name: "emscripten::val", ya: (a) => {
    var b = Rc(a);
    Qc(a);
    return b;
  }, Fa: (a, b) => qc(b), Oa: sc, Ga: null }, Tc = (a, b) => {
    switch (b) {
      case 4:
        return function(c) {
          return this.ya(ra[c >> 2]);
        };
      case 8:
        return function(c) {
          return this.ya(sa[c >> 3]);
        };
      default:
        throw new TypeError(`invalid float width (${b}): ${a}`);
    }
  }, Uc = new TextDecoder("utf-16le"), Vc = (a, b, c) => {
    a >>= 1;
    return Uc.decode(qa.subarray(a, Na(qa, a, b / 2, c)));
  }, Wc = (a, b, c) => {
    c != null ? c : c = 2147483647;
    if (2 > c) return 0;
    c -= 2;
    var d = b;
    c = c < 2 * a.length ? c / 2 : a.length;
    for (var e = 0; e < c; ++e) t[b >> 1] = a.charCodeAt(e), b += 2;
    t[b >> 1] = 0;
    return b - d;
  }, Xc = (a) => 2 * a.length, Yc = (a, b, c) => {
    var d = "";
    a >>= 2;
    for (var e = 0; !(e >= b / 4); e++) {
      var f = z[a + e];
      if (!f && !c) break;
      d += String.fromCodePoint(f);
    }
    return d;
  }, Zc = (a, b, c) => {
    c != null ? c : c = 2147483647;
    if (4 > c) return 0;
    var d = b;
    c = d + c - 4;
    for (var e = 0; e < a.length; ++e) {
      var f = a.codePointAt(e);
      65535 < f && e++;
      y[b >> 2] = f;
      b += 4;
      if (b + 4 > c) break;
    }
    y[b >> 2] = 0;
    return b - d;
  }, $c = (a) => {
    for (var b = 0, c = 0; c < a.length; ++c) 65535 < a.codePointAt(c) && c++, b += 4;
    return b;
  }, ad = 0, bd = [], cd = (a) => {
    var b = bd.length;
    bd.push(a);
    return b;
  }, dd = (a, b) => {
    for (var c = Array(a), d = 0; d < a; ++d) {
      var e = d, f = z[b + 4 * d >> 2], g = Wb[f];
      if (void 0 === g) throw a = `${`parameter ${d}`} has unknown type ${Ec(f)}`, new X(a);
      c[e] = g;
    }
    return c;
  }, ed = (a, b, c) => {
    var d = [];
    a = a(d, c);
    d.length && (z[b >> 2] = qc(d));
    return a;
  }, fd = {}, gd = (a) => {
    var b = fd[a];
    return void 0 === b ? W(a) : b;
  }, hd = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335], jd = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334], kd = {}, ld = (a) => {
    if (!(a instanceof za || "unwind" == a)) throw a;
  }, md = (a) => {
    var _a;
    ka = a;
    Ea || 0 < ad || ((_a = m.onExit) == null ? void 0 : _a.call(m, a), ja = true);
    throw new za(a);
  }, nd = (a) => {
    if (!ja) try {
      a();
    } catch (b) {
      ld(b);
    } finally {
      if (!(Ea || 0 < ad)) try {
        ka = a = ka, md(a);
      } catch (b) {
        ld(b);
      }
    }
  }, od = {}, qd = () => {
    var _a, _b;
    if (!pd) {
      var a = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: ((_b = (_a = globalThis.navigator) == null ? void 0 : _a.language) != null ? _b : "C").replace("-", "_") + ".UTF-8", _: ba || "./this.program" }, b;
      for (b in od) void 0 === od[b] ? delete a[b] : a[b] = od[b];
      var c = [];
      for (b in a) c.push(`${b}=${a[b]}`);
      pd = c;
    }
    return pd;
  }, pd, ud = (a, b, c, d) => {
    var e = { string: (h) => {
      var l = 0;
      if (null !== h && void 0 !== h && 0 !== h) {
        l = Qa(h) + 1;
        var r = rd(l);
        G(
          h,
          v,
          r,
          l
        );
        l = r;
      }
      return l;
    }, array: (h) => {
      var l = rd(h.length);
      q.set(h, l);
      return l;
    } };
    a = m["_" + a];
    var f = [], g = 0;
    if (d) for (var k = 0; k < d.length; k++) {
      var n = e[c[k]];
      n ? (0 === g && (g = sd()), f[k] = n(d[k])) : f[k] = d[k];
    }
    c = a(...f);
    return c = (function(h) {
      0 !== g && td(g);
      return "string" === b ? T(h) : "boolean" === b ? !!h : h;
    })(c);
  };
  N = Array(4096);
  zb(I, "/");
  Q("/tmp");
  Q("/home");
  Q("/home/web_user");
  (function() {
    Q("/dev");
    Ua(259, { read: () => 0, write: (d, e, f, g) => g, Ja: () => 0 });
    Cb("/dev/null", 259);
    Ta(1280, Wa);
    Ta(1536, Xa);
    Cb("/dev/tty", 1280);
    Cb("/dev/tty1", 1536);
    var a = new Uint8Array(1024), b = 0, c = () => {
      0 === b && (Ka(a), b = a.byteLength);
      return a[--b];
    };
    R("/dev", "random", c);
    R("/dev", "urandom", c);
    Q("/dev/shm");
    Q("/dev/shm/tmp");
  })();
  (function() {
    Q("/proc");
    var a = Q("/proc/self");
    Q("/proc/self/fd");
    zb({ Ma() {
      var b = Za(a, "fd", 16895, 73);
      b.pa = { Ja: I.pa.Ja };
      b.oa = { $a(c, d) {
        c = +d;
        var e = P(c);
        c = { parent: null, Ma: { yb: "fake" }, oa: { Ta: () => e.path }, id: c + 1 };
        return c.parent = c;
      }, hb() {
        return Array.from(jb.entries()).filter(([, c]) => c).map(([c]) => c.toString());
      } };
      return b;
    } }, "/proc/self/fd");
  })();
  (() => {
    let a = fc.prototype;
    Object.assign(a, { isAliasOf: function(c) {
      if (!(this instanceof fc && c instanceof fc)) return false;
      var d = this.na.va.ua, e = this.na.ta;
      c.na = c.na;
      var f = c.na.va.ua;
      for (c = c.na.ta; d.Aa; ) e = d.cb(e), d = d.Aa;
      for (; f.Aa; ) c = f.cb(c), f = f.Aa;
      return d === f && e === c;
    }, clone: function() {
      this.na.ta || ac(this);
      if (this.na.ab) return this.na.count.value += 1, this;
      var c = dc, d = Object, e = d.create, f = Object.getPrototypeOf(this), g = this.na;
      c = c(e.call(d, f, { na: { value: { count: g.count, Ya: g.Ya, ab: g.ab, ta: g.ta, va: g.va, xa: g.xa, Ea: g.Ea } } }));
      c.na.count.value += 1;
      c.na.Ya = false;
      return c;
    }, ["delete"]() {
      this.na.ta || ac(this);
      if (this.na.Ya && !this.na.ab) throw new X("Object already scheduled for deletion");
      cc(this);
      var c = this.na;
      --c.count.value;
      0 === c.count.value && (c.xa ? c.Ea.Qa(c.xa) : c.va.ua.Qa(c.ta));
      this.na.ab || (this.na.xa = void 0, this.na.ta = void 0);
    }, isDeleted: function() {
      return !this.na.ta;
    }, deleteLater: function() {
      this.na.ta || ac(this);
      if (this.na.Ya && !this.na.ab) throw new X("Object already scheduled for deletion");
      ec.push(this);
      this.na.Ya = true;
      return this;
    } });
    const b = Symbol.dispose;
    b && (a[b] = a["delete"]);
  })();
  Object.assign(yc.prototype, { Ob(a) {
    this.Cb && (a = this.Cb(a));
    return a;
  }, ub(a) {
    var _a;
    (_a = this.Qa) == null ? void 0 : _a.call(this, a);
  }, Oa: sc, ya: function(a) {
    function b() {
      return this.fb ? xc(this.ua.Ua, { va: this.ac, ta: c, Ea: this, xa: a }) : xc(this.ua.Ua, { va: this, ta: a });
    }
    var c = this.Ob(a);
    if (!c) return this.ub(a), null;
    var d = vc(this.ua, c);
    if (void 0 !== d) {
      if (0 === d.na.count.value) return d.na.ta = c, d.na.xa = a, d.clone();
      d = d.clone();
      this.ub(a);
      return d;
    }
    d = this.ua.Nb(c);
    d = hc[d];
    if (!d) return b.call(this);
    d = this.eb ? d.Ib : d.pointerType;
    var e = tc(c, this.ua, d.ua);
    return null === e ? b.call(this) : this.fb ? xc(d.ua.Ua, { va: d, ta: e, Ea: this, xa: a }) : xc(d.ua.Ua, { va: d, ta: e });
  } });
  m.noExitRuntime && (Ea = m.noExitRuntime);
  m.preloadPlugins && (fb = m.preloadPlugins);
  m.print && (ha = m.print);
  m.printErr && (p = m.printErr);
  m.wasmBinary && (ia = m.wasmBinary);
  m.thisProgram && (ba = m.thisProgram);
  if (m.preInit) for ("function" == typeof m.preInit && (m.preInit = [m.preInit]); 0 < m.preInit.length; ) m.preInit.shift()();
  m.addRunDependency = eb;
  m.removeRunDependency = db;
  m.ccall = ud;
  m.cwrap = (a, b, c, d) => {
    var e = !c || c.every((f) => "number" === f || "boolean" === f);
    return "string" !== b && e && !d ? m["_" + a] : (...f) => ud(a, b, c, f, d);
  };
  m.getExceptionMessage = (a) => {
    a = a.getArg(vd, 0);
    var b = wd(a);
    a = sd();
    var c = rd(4), d = rd(4);
    xd(b, c, d);
    b = z[c >> 2];
    d = z[d >> 2];
    c = T(b);
    Z(b);
    if (d) {
      var e = T(d);
      Z(d);
    }
    td(a);
    return [c, e];
  };
  m.FS_preloadFile = async (a, b, c, d, e, f, g, k) => {
    var n = b ? La(Ga(a + "/" + b)) : a, h = `cp ${n}`;
    eb(h);
    try {
      var l = c;
      "string" == typeof c && (l = await bb(c));
      l = await gb(l, n);
      k == null ? void 0 : k();
      f || Qb(a, b, l, d, e, g);
    } finally {
      db(h);
    }
  };
  m.FS_unlink = (...a) => Fb(...a);
  m.FS_createPath = (...a) => Ob(...a);
  m.FS_createDevice = (...a) => R(...a);
  m.FS_createDataFile = (...a) => Qb(...a);
  m.FS_createLazyFile = (...a) => Sb(...a);
  var Dc, yd, Z, zd, ua, td, rd, sd, wd, xd, vd, pa, Ac, Ad = {
    U: function(a, b) {
      try {
        return a = T(a), Ib(a, b), 0;
      } catch (c) {
        if ("undefined" == typeof S || "ErrnoError" !== c.name) throw c;
        return -c.qa;
      }
    },
    X: function(a, b, c) {
      try {
        b = T(b);
        b = U(a, b);
        if (c & -8) return -28;
        var d = O(b, { Ra: true }).node;
        if (!d) return -44;
        a = "";
        c & 4 && (a += "r");
        c & 2 && (a += "w");
        c & 1 && (a += "x");
        return a && rb(d, a) ? -2 : 0;
      } catch (e) {
        if ("undefined" == typeof S || "ErrnoError" !== e.name) throw e;
        return -e.qa;
      }
    },
    W: function(a, b) {
      try {
        var c = P(a);
        Hb(c, c.node, b, false);
        return 0;
      } catch (d) {
        if ("undefined" == typeof S || "ErrnoError" !== d.name) throw d;
        return -d.qa;
      }
    },
    T: function(a) {
      try {
        var b = P(a);
        yb(b, b.node, { timestamp: Date.now(), Kb: false });
        return 0;
      } catch (c) {
        if ("undefined" == typeof S || "ErrnoError" !== c.name) throw c;
        return -c.qa;
      }
    },
    b: function(a, b, c) {
      Ub = c;
      try {
        var d = P(a);
        switch (b) {
          case 0:
            var e = V();
            if (0 > e) break;
            for (; jb[e]; ) e++;
            return xb(d, e).Pa;
          case 1:
          case 2:
            return 0;
          case 3:
            return d.flags;
          case 4:
            return e = V(), d.flags |= e, 0;
          case 12:
            return e = V(), t[e + 0 >> 1] = 2, 0;
          case 13:
          case 14:
            return 0;
        }
        return -28;
      } catch (f) {
        if ("undefined" == typeof S || "ErrnoError" !== f.name) throw f;
        return -f.qa;
      }
    },
    R: function(a, b) {
      try {
        var c = P(a), d = c.node, e = c.pa.Ha;
        a = e ? c : d;
        e != null ? e : e = d.oa.Ha;
        vb(e, 63);
        var f = e(a);
        return Tb(b, f);
      } catch (g) {
        if ("undefined" == typeof S || "ErrnoError" !== g.name) throw g;
        return -g.qa;
      }
    },
    L: function(a, b) {
      b = -9007199254740992 > b || 9007199254740992 < b ? NaN : Number(b);
      try {
        if (isNaN(b)) return -61;
        var c = P(a);
        if (0 > b || 0 === (c.flags & 2097155)) throw new H(28);
        Jb(c, c.node, b);
        return 0;
      } catch (d) {
        if ("undefined" == typeof S || "ErrnoError" !== d.name) throw d;
        return -d.qa;
      }
    },
    K: function(a, b) {
      try {
        if (0 === b) return -28;
        var c = Qa("/") + 1;
        if (b < c) return -68;
        G("/", v, a, b);
        return c;
      } catch (d) {
        if ("undefined" == typeof S || "ErrnoError" !== d.name) throw d;
        return -d.qa;
      }
    },
    v: function(a, b, c) {
      try {
        var d = P(a);
        if (!d.Sa) {
          var e = O(d.path, { Ra: true }).node;
          var f = vb(e.oa.hb, 54)(e);
          d.Sa = f;
        }
        a = 0;
        var g = Mb(d, 0, 1), k = Math.floor(g / 280), n = Math.min(d.Sa.length, k + Math.floor(c / 280));
        for (c = k; c < n; c++) {
          var h = d.Sa[c];
          if ("." === h) {
            var l = d.node.id;
            var r = 4;
          } else if (".." === h) l = O(d.path, { parent: true }).node.id, r = 4;
          else {
            try {
              var x = K(d.node, h);
            } catch (u) {
              if (28 === (u == null ? void 0 : u.qa)) continue;
              throw u;
            }
            l = x.id;
            r = 8192 === (x.mode & 61440) ? 2 : J(x.mode) ? 4 : 40960 === (x.mode & 61440) ? 10 : 8;
          }
          B[b + a >> 3] = BigInt(l);
          B[b + a + 8 >> 3] = BigInt(280 * (c + 1));
          t[b + a + 16 >> 1] = 280;
          q[b + a + 18] = r;
          G(h, v, b + a + 19, 256);
          a += 280;
        }
        Mb(d, 280 * c, 0);
        return a;
      } catch (u) {
        if ("undefined" == typeof S || "ErrnoError" !== u.name) throw u;
        return -u.qa;
      }
    },
    S: function(a, b, c) {
      Ub = c;
      try {
        var d = P(a);
        switch (b) {
          case 21509:
            return d.sa ? 0 : -59;
          case 21505:
            if (!d.sa) return -59;
            if (d.sa.Na.Tb) {
              a = [3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
              var e = V();
              y[e >> 2] = 25856;
              y[e + 4 >> 2] = 5;
              y[e + 8 >> 2] = 191;
              y[e + 12 >> 2] = 35387;
              for (var f = 0; 32 > f; f++) q[e + f + 17] = a[f] || 0;
            }
            return 0;
          case 21510:
          case 21511:
          case 21512:
            return d.sa ? 0 : -59;
          case 21506:
          case 21507:
          case 21508:
            if (!d.sa) return -59;
            if (d.sa.Na.Ub) for (e = V(), a = [], f = 0; 32 > f; f++) a.push(q[e + f + 17]);
            return 0;
          case 21519:
            if (!d.sa) return -59;
            e = V();
            return y[e >> 2] = 0;
          case 21520:
            return d.sa ? -28 : -59;
          case 21537:
          case 21531:
            e = V();
            if (!d.pa.Sb) throw new H(59);
            return d.pa.Sb(d, b, e);
          case 21523:
            if (!d.sa) return -59;
            d.sa.Na.Vb && (f = [24, 80], e = V(), t[e >> 1] = f[0], t[e + 2 >> 1] = f[1]);
            return 0;
          case 21524:
            return d.sa ? 0 : -59;
          case 21515:
            return d.sa ? 0 : -59;
          default:
            return -28;
        }
      } catch (g) {
        if ("undefined" == typeof S || "ErrnoError" !== g.name) throw g;
        return -g.qa;
      }
    },
    P: function(a, b) {
      try {
        return a = T(a), Tb(b, Gb(a, true));
      } catch (c) {
        if ("undefined" == typeof S || "ErrnoError" !== c.name) throw c;
        return -c.qa;
      }
    },
    G: function(a, b, c) {
      try {
        return b = T(b), b = U(a, b), Q(b, c), 0;
      } catch (d) {
        if ("undefined" == typeof S || "ErrnoError" !== d.name) throw d;
        return -d.qa;
      }
    },
    N: function(a, b, c, d) {
      try {
        b = T(b);
        var e = d & 256;
        b = U(a, b, d & 4096);
        return Tb(
          c,
          e ? Gb(b, true) : Gb(b)
        );
      } catch (f) {
        if ("undefined" == typeof S || "ErrnoError" !== f.name) throw f;
        return -f.qa;
      }
    },
    j: function(a, b, c, d) {
      Ub = d;
      try {
        b = T(b);
        b = U(a, b);
        var e = d ? V() : 0;
        return Kb(b, c, e).Pa;
      } catch (f) {
        if ("undefined" == typeof S || "ErrnoError" !== f.name) throw f;
        return -f.qa;
      }
    },
    C: function(a, b, c, d) {
      try {
        b = T(b);
        b = U(a, b);
        if (0 >= d) return -28;
        var e = O(b).node;
        if (!e) throw new H(44);
        if (!e.oa.Ta) throw new H(28);
        var f = e.oa.Ta(e);
        var g = Math.min(d, Qa(f)), k = q[c + g];
        G(f, v, c, d + 1);
        q[c + g] = k;
        return g;
      } catch (n) {
        if ("undefined" == typeof S || "ErrnoError" !== n.name) throw n;
        return -n.qa;
      }
    },
    B: function(a) {
      try {
        return a = T(a), Eb(a), 0;
      } catch (b) {
        if ("undefined" == typeof S || "ErrnoError" !== b.name) throw b;
        return -b.qa;
      }
    },
    Q: function(a, b) {
      try {
        return a = T(a), Tb(b, Gb(a));
      } catch (c) {
        if ("undefined" == typeof S || "ErrnoError" !== c.name) throw c;
        return -c.qa;
      }
    },
    z: function(a, b, c) {
      try {
        b = T(b);
        b = U(a, b);
        if (c) if (512 === c) Eb(b);
        else return -28;
        else Fb(b);
        return 0;
      } catch (d) {
        if ("undefined" == typeof S || "ErrnoError" !== d.name) throw d;
        return -d.qa;
      }
    },
    y: function(a, b, c) {
      try {
        b = T(b);
        b = U(a, b, true);
        var d = Date.now(), e, f;
        if (c) {
          var g = z[c >> 2] + 4294967296 * y[c + 4 >> 2], k = y[c + 8 >> 2];
          1073741823 == k ? e = d : 1073741822 == k ? e = null : e = 1e3 * g + k / 1e6;
          c += 16;
          g = z[c >> 2] + 4294967296 * y[c + 4 >> 2];
          k = y[c + 8 >> 2];
          1073741823 == k ? f = d : 1073741822 == k ? f = null : f = 1e3 * g + k / 1e6;
        } else f = e = d;
        if (null !== (f != null ? f : e)) {
          a = e;
          var n = O(b, { Ra: true }).node;
          vb(n.oa.Ia, 63)(n, { La: a, Ca: f });
        }
        return 0;
      } catch (h) {
        if ("undefined" == typeof S || "ErrnoError" !== h.name) throw h;
        return -h.qa;
      }
    },
    Y: () => D(""),
    m: (a, b, c, d, e) => {
      b = W(b);
      d = /* @__PURE__ */ BigInt("0") === d;
      let f = (g) => g;
      if (d) {
        const g = 8 * c;
        f = (k) => BigInt.asUintN(g, k);
        e = f(e);
      }
      Y(a, {
        name: b,
        ya: f,
        Fa: (g, k) => {
          "number" == typeof k && (k = BigInt(k));
          return k;
        },
        Oa: $b(b, c, !d),
        Ga: null
      });
    },
    o: (a, b, c, d) => {
      b = W(b);
      Y(a, { name: b, ya: function(e) {
        return !!e;
      }, Fa: function(e, f) {
        return f ? c : d;
      }, Oa: function(e) {
        return this.ya(v[e]);
      }, Ga: null });
    },
    _: (a, b, c, d, e, f, g, k, n, h, l, r, x) => {
      l = W(l);
      f = Bc(e, f);
      k && (k = Bc(g, k));
      h && (h = Bc(n, h));
      x = Bc(r, x);
      var u = kc(l);
      jc(u, function() {
        Fc(`Cannot construct ${l} due to unbound types`, [d]);
      });
      Hc([a, b, c], d ? [d] : [], (w) => {
        var _a;
        w = w[0];
        if (d) {
          var A = w.ua;
          var E = A.Ua;
        } else E = fc.prototype;
        w = gc(l, function(...ub) {
          if (Object.getPrototypeOf(this) !== M) throw new X(`Use 'new' to construct ${l}`);
          if (void 0 === F.Da) throw new X(`${l} has no accessible constructor`);
          var Gc = F.Da[ub.length];
          if (void 0 === Gc) throw new X(`Tried to invoke ctor of ${l} with invalid number of parameters (${ub.length}) - expected (${Object.keys(F.Da).toString()}) parameters instead!`);
          return Gc.apply(this, ub);
        });
        var M = Object.create(E, { constructor: { value: w } });
        w.prototype = M;
        var F = new lc(l, w, M, x, A, f, k, h);
        if (F.Aa) {
          var C;
          (_a = (C = F.Aa).sb) != null ? _a : C.sb = [];
          F.Aa.sb.push(F);
        }
        A = new yc(l, F, true, false, false);
        C = new yc(l + "*", F, false, false, false);
        E = new yc(l + " const*", F, false, true, false);
        hc[a] = { pointerType: C, Ib: E };
        zc(u, w);
        return [A, C, E];
      });
    },
    e: (a, b, c, d, e, f, g, k, n) => {
      var h = Lc(c, d);
      b = W(b);
      b = Mc(b);
      f = Bc(e, f);
      Hc([], [a], (l) => {
        function r() {
          Fc(`Cannot call ${x} due to unbound types`, h);
        }
        l = l[0];
        var x = `${l.name}.${b}`;
        b.startsWith("@@") && (b = Symbol[b.substring(2)]);
        k && l.ua.bc.push(b);
        var u = l.ua.Ua, w = u[b];
        void 0 === w || void 0 === w.wa && w.className !== l.name && w.Xa === c - 2 ? (r.Xa = c - 2, r.className = l.name, u[b] = r) : (ic(u, b, x), u[b].wa[c - 2] = r);
        Hc([], h, (A) => {
          A = Kc(x, A, l, f, g, n);
          void 0 === u[b].wa ? (A.Xa = c - 2, u[b] = A) : u[b].wa[c - 2] = A;
          return [];
        });
        return [];
      });
    },
    Z: (a) => Y(a, Sc),
    l: (a, b, c) => {
      b = W(b);
      Y(a, { name: b, ya: (d) => d, Fa: (d, e) => e, Oa: Tc(b, c), Ga: null });
    },
    t: (a, b, c, d, e, f, g) => {
      var k = Lc(b, c);
      a = W(a);
      a = Mc(a);
      e = Bc(d, e);
      jc(a, function() {
        Fc(`Cannot call ${a} due to unbound types`, k);
      }, b - 1);
      Hc([], k, (n) => {
        zc(a, Kc(a, [n[0], null].concat(n.slice(1)), null, e, f, g), b - 1);
        return [];
      });
    },
    c: (a, b, c, d, e) => {
      b = W(b);
      let f = (k) => k;
      if (0 === d) {
        var g = 32 - 8 * c;
        f = (k) => k << g >>> g;
        e = f(e);
      }
      Y(a, { name: b, ya: f, Fa: (k, n) => n, Oa: $b(
        b,
        c,
        0 !== d
      ), Ga: null });
    },
    a: (a, b, c) => {
      function d(f) {
        return new e(q.buffer, z[f + 4 >> 2], z[f >> 2]);
      }
      var e = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array, BigInt64Array, BigUint64Array][b];
      c = W(c);
      Y(a, { name: c, ya: d, Oa: d }, { Qb: true });
    },
    n: (a, b) => {
      b = W(b);
      Y(a, { name: b, ya(c) {
        var d = T(c + 4, z[c >> 2], true);
        Z(c);
        return d;
      }, Fa(c, d) {
        d instanceof ArrayBuffer && (d = new Uint8Array(d));
        var e = "string" == typeof d;
        if (!(e || ArrayBuffer.isView(d) && 1 == d.BYTES_PER_ELEMENT)) throw new X("Cannot pass non-string to std::string");
        var f = e ? Qa(d) : d.length;
        var g = yd(4 + f + 1), k = g + 4;
        z[g >> 2] = f;
        e ? G(d, v, k, f + 1) : v.set(d, k);
        null !== c && c.push(Z, g);
        return g;
      }, Oa: sc, Ga(c) {
        Z(c);
      } });
    },
    f: (a, b, c) => {
      c = W(c);
      if (2 === b) {
        var d = Vc;
        var e = Wc;
        var f = Xc;
      } else d = Yc, e = Zc, f = $c;
      Y(a, { name: c, ya: (g) => {
        var k = d(g + 4, z[g >> 2] * b, true);
        Z(g);
        return k;
      }, Fa: (g, k) => {
        if ("string" != typeof k) throw new X(`Cannot pass non-string to C++ string type ${c}`);
        var n = f(k), h = yd(4 + n + b);
        z[h >> 2] = n / b;
        e(k, h + 4, n + b);
        null !== g && g.push(Z, h);
        return h;
      }, Oa: sc, Ga(g) {
        Z(g);
      } });
    },
    p: (a, b) => {
      b = W(b);
      Y(a, {
        wb: true,
        name: b,
        ya: () => {
        },
        Fa: () => {
        }
      });
    },
    r: () => {
      Ea = false;
      ad = 0;
    },
    V: (a, b, c) => {
      var [d, ...e] = dd(a, b);
      b = d.Fa.bind(d);
      var f = e.map((n) => n.Oa.bind(n));
      a--;
      var g = { toValue: Rc };
      a = f.map((n, h) => {
        var l = `argFromPtr${h}`;
        g[l] = n;
        return `${l}(args${h ? "+" + 8 * h : ""})`;
      });
      switch (c) {
        case 0:
          var k = "toValue(handle)";
          break;
        case 2:
          k = "new (toValue(handle))";
          break;
        case 3:
          k = "";
          break;
        case 1:
          g.getStringOrSymbol = gd, k = "toValue(handle)[getStringOrSymbol(methodName)]";
      }
      k += `(${a})`;
      d.wb || (g.toReturnWire = b, g.emval_returnValue = ed, k = `return emval_returnValue(toReturnWire, destructorsRef, ${k})`);
      k = `return function (handle, methodName, destructorsRef, args) {
${k}
}`;
      c = new Function(Object.keys(g), k)(...Object.values(g));
      k = `methodCaller<(${e.map((n) => n.name)}) => ${d.name}>`;
      return cd(gc(k, c));
    },
    O: (a, b, c, d, e) => bd[a](b, c, d, e),
    E: (a) => {
      var b = Rc(a);
      Ic(b);
      Qc(a);
    },
    D: function(a, b) {
      a = -9007199254740992 > a || 9007199254740992 < a ? NaN : Number(a);
      a = new Date(1e3 * a);
      y[b >> 2] = a.getSeconds();
      y[b + 4 >> 2] = a.getMinutes();
      y[b + 8 >> 2] = a.getHours();
      y[b + 12 >> 2] = a.getDate();
      y[b + 16 >> 2] = a.getMonth();
      y[b + 20 >> 2] = a.getFullYear() - 1900;
      y[b + 24 >> 2] = a.getDay();
      var c = a.getFullYear();
      y[b + 28 >> 2] = (0 !== c % 4 || 0 === c % 100 && 0 !== c % 400 ? jd : hd)[a.getMonth()] + a.getDate() - 1 | 0;
      y[b + 36 >> 2] = -(60 * a.getTimezoneOffset());
      c = new Date(a.getFullYear(), 6, 1).getTimezoneOffset();
      var d = new Date(a.getFullYear(), 0, 1).getTimezoneOffset();
      y[b + 32 >> 2] = (c != d && a.getTimezoneOffset() == Math.min(d, c)) | 0;
    },
    s: (a, b) => {
      kd[a] && (clearTimeout(kd[a].id), delete kd[a]);
      if (!b) return 0;
      var c = setTimeout(() => {
        delete kd[a];
        nd(() => zd(a, performance.now()));
      }, b);
      kd[a] = { id: c, rc: b };
      return 0;
    },
    F: (a, b, c, d) => {
      var e = (/* @__PURE__ */ new Date()).getFullYear(), f = new Date(e, 0, 1).getTimezoneOffset();
      e = new Date(e, 6, 1).getTimezoneOffset();
      z[a >> 2] = 60 * Math.max(f, e);
      y[b >> 2] = Number(f != e);
      b = (g) => {
        var k = Math.abs(g);
        return `UTC${0 <= g ? "-" : "+"}${String(Math.floor(k / 60)).padStart(2, "0")}${String(k % 60).padStart(2, "0")}`;
      };
      a = b(f);
      b = b(e);
      e < f ? (G(a, v, c, 17), G(b, v, d, 17)) : (G(a, v, d, 17), G(b, v, c, 17));
    },
    A: function(a, b, c) {
      if (!(0 <= a && 3 >= a)) return 28;
      B[c >> 3] = BigInt(Math.round(1e6 * (0 === a ? Date.now() : performance.now())));
      return 0;
    },
    k: () => Date.now(),
    g: () => performance.now(),
    w: (a) => {
      var b = v.length;
      a >>>= 0;
      if (2147483648 < a) return false;
      for (var c = 1; 4 >= c; c *= 2) {
        var d = b * (1 + 0.2 / c);
        d = Math.min(d, a + 100663296);
        a: {
          d = (Math.min(2147483648, 65536 * Math.ceil(Math.max(a, d) / 65536)) - pa.buffer.byteLength + 65535) / 65536 | 0;
          try {
            pa.grow(d);
            oa();
            var e = 1;
            break a;
          } catch (f) {
          }
          e = void 0;
        }
        if (e) return true;
      }
      return false;
    },
    I: (a, b) => {
      var c = 0, d = 0, e;
      for (e of qd()) {
        var f = b + c;
        z[a + d >> 2] = f;
        c += G(e, v, f, Infinity) + 1;
        d += 4;
      }
      return 0;
    },
    J: (a, b) => {
      var c = qd();
      z[a >> 2] = c.length;
      a = 0;
      for (var d of c) a += Qa(d) + 1;
      z[b >> 2] = a;
      return 0;
    },
    d: function(a) {
      try {
        var b = P(a);
        Lb(b);
        return 0;
      } catch (c) {
        if ("undefined" == typeof S || "ErrnoError" !== c.name) throw c;
        return c.qa;
      }
    },
    x: function(a, b) {
      try {
        var c = P(a);
        q[b] = c.sa ? 2 : J(c.mode) ? 3 : 40960 === (c.mode & 61440) ? 7 : 4;
        t[b + 2 >> 1] = 0;
        B[b + 8 >> 3] = BigInt(0);
        B[b + 16 >> 3] = BigInt(0);
        return 0;
      } catch (d) {
        if ("undefined" == typeof S || "ErrnoError" !== d.name) throw d;
        return d.qa;
      }
    },
    i: function(a, b, c, d) {
      try {
        a: {
          var e = P(a);
          a = b;
          for (var f, g = b = 0; g < c; g++) {
            var k = z[a >> 2], n = z[a + 4 >> 2];
            a += 8;
            var h = e, l = k, r = n, x = f, u = q;
            if (0 > r || 0 > x) throw new H(28);
            if (null === h.Pa) throw new H(8);
            if (1 === (h.flags & 2097155)) throw new H(8);
            if (J(h.node.mode)) throw new H(31);
            if (!h.pa.read) throw new H(28);
            var w = "undefined" != typeof x;
            if (!w) x = h.position;
            else if (!h.seekable) throw new H(70);
            var A = h.pa.read(h, u, l, r, x);
            w || (h.position += A);
            var E = A;
            if (0 > E) {
              var M = -1;
              break a;
            }
            b += E;
            if (E < n) break;
            "undefined" != typeof f && (f += E);
          }
          M = b;
        }
        z[d >> 2] = M;
        return 0;
      } catch (F) {
        if ("undefined" == typeof S || "ErrnoError" !== F.name) throw F;
        return F.qa;
      }
    },
    H: function(a, b, c, d) {
      b = -9007199254740992 > b || 9007199254740992 < b ? NaN : Number(b);
      try {
        if (isNaN(b)) return 61;
        var e = P(a);
        Mb(e, b, c);
        B[d >> 3] = BigInt(e.position);
        e.Sa && 0 === b && 0 === c && (e.Sa = null);
        return 0;
      } catch (f) {
        if ("undefined" == typeof S || "ErrnoError" !== f.name) throw f;
        return f.qa;
      }
    },
    M: function(a) {
      var _a, _b;
      try {
        var b = P(a);
        return (_b = (_a = b.pa) == null ? void 0 : _a.Za) == null ? void 0 : _b.call(_a, b);
      } catch (c) {
        if ("undefined" == typeof S || "ErrnoError" !== c.name) throw c;
        return c.qa;
      }
    },
    h: function(a, b, c, d) {
      try {
        a: {
          var e = P(a);
          a = b;
          for (var f, g = b = 0; g < c; g++) {
            var k = z[a >> 2], n = z[a + 4 >> 2];
            a += 8;
            var h = Nb(e, q, k, n, f);
            if (0 > h) {
              var l = -1;
              break a;
            }
            b += h;
            if (h < n) break;
            "undefined" != typeof f && (f += h);
          }
          l = b;
        }
        z[d >> 2] = l;
        return 0;
      } catch (r) {
        if ("undefined" == typeof S || "ErrnoError" !== r.name) throw r;
        return r.qa;
      }
    },
    q: md,
    u: (a, b) => Ka(v.subarray(a, a + b))
  };
  function Bd() {
    function a() {
      var _a;
      m.calledRun = true;
      if (!ja) {
        na = true;
        if (!m.noFSInit && !lb) {
          var b, c;
          lb = true;
          b != null ? b : b = m.stdin;
          c != null ? c : c = m.stdout;
          d != null ? d : d = m.stderr;
          b ? R("/dev", "stdin", b) : Db("/dev/tty", "/dev/stdin");
          c ? R("/dev", "stdout", null, c) : Db("/dev/tty", "/dev/stdout");
          d ? R("/dev", "stderr", null, d) : Db("/dev/tty1", "/dev/stderr");
          Kb("/dev/stdin", 0);
          Kb("/dev/stdout", 1);
          Kb("/dev/stderr", 1);
        }
        Cd.aa();
        mb = false;
        la == null ? void 0 : la(m);
        (_a = m.onRuntimeInitialized) == null ? void 0 : _a.call(m);
        if (m.postRun) for ("function" == typeof m.postRun && (m.postRun = [m.postRun]); m.postRun.length; ) {
          var d = m.postRun.shift();
          Ba.push(d);
        }
        Aa(Ba);
      }
    }
    if (0 < L) cb = Bd;
    else {
      if (m.preRun) for ("function" == typeof m.preRun && (m.preRun = [m.preRun]); m.preRun.length; ) Da();
      Aa(Ca);
      0 < L ? cb = Bd : m.setStatus ? (m.setStatus("Running..."), setTimeout(() => {
        setTimeout(() => m.setStatus(""), 1);
        a();
      }, 1)) : a();
    }
  }
  var Cd;
  Cd = await (async function() {
    function a(c) {
      c = Cd = c.exports;
      Dc = c.ba;
      yd = c.ca;
      Z = c.da;
      zd = c.fa;
      ua = c.ga;
      td = c.ha;
      rd = c.ia;
      sd = c.ja;
      wd = c.la;
      xd = c.ma;
      pa = c.$;
      Ac = c.ea;
      vd = c.ka;
      oa();
      return Cd;
    }
    var b = { a: Ad };
    if (m.instantiateWasm) return new Promise((c) => {
      m.instantiateWasm(b, (d, e) => {
        c(a(d, e));
      });
    });
    va != null ? va : va = m.locateFile ? m.locateFile ? m.locateFile("surge-wasm.wasm", da) : da + "surge-wasm.wasm" : new URL("surge-wasm.wasm", import_meta.url).href;
    return a((await ya(b)).instance);
  })();
  Bd();
  na ? moduleRtn = m : moduleRtn = new Promise((a, b) => {
    la = a;
    ma = b;
  });
  ;
  return moduleRtn;
}
var surge_wasm_default = SurgeModule;
export {
  surge_wasm_default as default
};
