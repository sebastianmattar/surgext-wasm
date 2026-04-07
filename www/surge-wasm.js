const import_meta = {};
async function SurgeModule(moduleArg = {}) {
  var moduleRtn;
  var _globalThis$process, _globalThis$process2, _this5 = this;
  function _toArray(r) {
    return _arrayWithHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableRest();
  }
  function _slicedToArray(r, e) {
    return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (null != t) {
      var e, n, i, u, a = [], f = true, o = false;
      try {
        if (i = (t = t.call(r)).next, 0 === l) {
          if (Object(t) !== t) return;
          f = false;
        } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = true) ;
      } catch (r2) {
        o = true, n = r2;
      } finally {
        try {
          if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
        } finally {
          if (o) throw n;
        }
      }
      return a;
    }
  }
  function _arrayWithHoles(r) {
    if (Array.isArray(r)) return r;
  }
  function _toConsumableArray(r) {
    return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
  }
  function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _iterableToArray(r) {
    if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
  }
  function _arrayWithoutHoles(r) {
    if (Array.isArray(r)) return _arrayLikeToArray(r);
  }
  function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
  }
  function _defineProperties(e, r) {
    for (var t = 0; t < r.length; t++) {
      var o = r[t];
      o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
  }
  function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
  }
  function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != _typeof(i)) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
  }
  function _callSuper(t, o, e) {
    return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
  }
  function _possibleConstructorReturn(t, e) {
    if (e && ("object" == _typeof(e) || "function" == typeof e)) return e;
    if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized(t);
  }
  function _assertThisInitialized(e) {
    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e;
  }
  function _inherits(t, e) {
    if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
    t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: true, configurable: true } }), Object.defineProperty(t, "prototype", { writable: false }), e && _setPrototypeOf(t, e);
  }
  function _wrapNativeSuper(t) {
    var r = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
    return _wrapNativeSuper = function _wrapNativeSuper2(t2) {
      if (null === t2 || !_isNativeFunction(t2)) return t2;
      if ("function" != typeof t2) throw new TypeError("Super expression must either be null or a function");
      if (void 0 !== r) {
        if (r.has(t2)) return r.get(t2);
        r.set(t2, Wrapper);
      }
      function Wrapper() {
        return _construct(t2, arguments, _getPrototypeOf(this).constructor);
      }
      return Wrapper.prototype = Object.create(t2.prototype, { constructor: { value: Wrapper, enumerable: false, writable: true, configurable: true } }), _setPrototypeOf(Wrapper, t2);
    }, _wrapNativeSuper(t);
  }
  function _construct(t, e, r) {
    if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
    var o = [null];
    o.push.apply(o, e);
    var p = new (t.bind.apply(t, o))();
    return r && _setPrototypeOf(p, r.prototype), p;
  }
  function _isNativeReflectConstruct() {
    try {
      var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (t2) {
    }
    return (_isNativeReflectConstruct = function _isNativeReflectConstruct2() {
      return !!t;
    })();
  }
  function _isNativeFunction(t) {
    try {
      return -1 !== Function.toString.call(t).indexOf("[native code]");
    } catch (n) {
      return "function" == typeof t;
    }
  }
  function _setPrototypeOf(t, e) {
    return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t2, e2) {
      return t2.__proto__ = e2, t2;
    }, _setPrototypeOf(t, e);
  }
  function _getPrototypeOf(t) {
    return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t2) {
      return t2.__proto__ || Object.getPrototypeOf(t2);
    }, _getPrototypeOf(t);
  }
  function _createForOfIteratorHelper(r, e) {
    var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (!t) {
      if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
        t && (r = t);
        var _n = 0, F = function F2() {
        };
        return { s: F, n: function n() {
          return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
        }, e: function e2(r2) {
          throw r2;
        }, f: F };
      }
      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var o, a = true, u = false;
    return { s: function s() {
      t = t.call(r);
    }, n: function n() {
      var r2 = t.next();
      return a = r2.done, r2;
    }, e: function e2(r2) {
      u = true, o = r2;
    }, f: function f() {
      try {
        a || null == t["return"] || t["return"]();
      } finally {
        if (u) throw o;
      }
    } };
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }
  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _regenerator() {
    var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag";
    function i(r2, n2, o2, i2) {
      var c2 = n2 && n2.prototype instanceof Generator ? n2 : Generator, u2 = Object.create(c2.prototype);
      return _regeneratorDefine2(u2, "_invoke", (function(r3, n3, o3) {
        var i3, c3, u3, f2 = 0, p = o3 || [], y = false, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d2(t2, r4) {
          return i3 = t2, c3 = 0, u3 = e, G.n = r4, a;
        } };
        function d(r4, n4) {
          for (c3 = r4, u3 = n4, t = 0; !y && f2 && !o4 && t < p.length; t++) {
            var o4, i4 = p[t], d2 = G.p, l = i4[2];
            r4 > 3 ? (o4 = l === n4) && (u3 = i4[(c3 = i4[4]) ? 5 : (c3 = 3, 3)], i4[4] = i4[5] = e) : i4[0] <= d2 && ((o4 = r4 < 2 && d2 < i4[1]) ? (c3 = 0, G.v = n4, G.n = i4[1]) : d2 < l && (o4 = r4 < 3 || i4[0] > n4 || n4 > l) && (i4[4] = r4, i4[5] = n4, G.n = l, c3 = 0));
          }
          if (o4 || r4 > 1) return a;
          throw y = true, n4;
        }
        return function(o4, p2, l) {
          if (f2 > 1) throw TypeError("Generator is already running");
          for (y && 1 === p2 && d(p2, l), c3 = p2, u3 = l; (t = c3 < 2 ? e : u3) || !y; ) {
            i3 || (c3 ? c3 < 3 ? (c3 > 1 && (G.n = -1), d(c3, u3)) : G.n = u3 : G.v = u3);
            try {
              if (f2 = 2, i3) {
                if (c3 || (o4 = "next"), t = i3[o4]) {
                  if (!(t = t.call(i3, u3))) throw TypeError("iterator result is not an object");
                  if (!t.done) return t;
                  u3 = t.value, c3 < 2 && (c3 = 0);
                } else 1 === c3 && (t = i3["return"]) && t.call(i3), c3 < 2 && (u3 = TypeError("The iterator does not provide a '" + o4 + "' method"), c3 = 1);
                i3 = e;
              } else if ((t = (y = G.n < 0) ? u3 : r3.call(n3, G)) !== a) break;
            } catch (t2) {
              i3 = e, c3 = 1, u3 = t2;
            } finally {
              f2 = 1;
            }
          }
          return { value: t, done: y };
        };
      })(r2, o2, i2), true), u2;
    }
    var a = {};
    function Generator() {
    }
    function GeneratorFunction() {
    }
    function GeneratorFunctionPrototype() {
    }
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function() {
      return this;
    }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e2) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(e2, GeneratorFunctionPrototype) : (e2.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e2, o, "GeneratorFunction")), e2.prototype = Object.create(u), e2;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function() {
      return this;
    }), _regeneratorDefine2(u, "toString", function() {
      return "[object Generator]";
    }), (_regenerator = function _regenerator2() {
      return { w: i, m: f };
    })();
  }
  function _regeneratorDefine2(e, r, n, t) {
    var i = Object.defineProperty;
    try {
      i({}, "", {});
    } catch (e2) {
      i = 0;
    }
    _regeneratorDefine2 = function _regeneratorDefine(e2, r2, n2, t2) {
      function o(r3, n3) {
        _regeneratorDefine2(e2, r3, function(e3) {
          return this._invoke(r3, n3, e3);
        });
      }
      r2 ? i ? i(e2, r2, { value: n2, enumerable: !t2, configurable: !t2, writable: !t2 }) : e2[r2] = n2 : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine2(e, r, n, t);
  }
  function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
      return typeof o2;
    } : function(o2) {
      return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
    }, _typeof(o);
  }
  function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
      var i = n[a](c), u = i.value;
    } catch (n2) {
      return void e(n2);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
  }
  function _asyncToGenerator(n) {
    return function() {
      var t = this, e = arguments;
      return new Promise(function(r, o) {
        var a = n.apply(t, e);
        function _next(n2) {
          asyncGeneratorStep(a, r, o, _next, _throw, "next", n2);
        }
        function _throw(n2) {
          asyncGeneratorStep(a, r, o, _next, _throw, "throw", n2);
        }
        _next(void 0);
      });
    };
  }
  (function(_process$versions) {
    function humanReadableVersionToPacked(str) {
      str = str.split("-")[0];
      var vers = str.split(".").slice(0, 3);
      while (vers.length < 3) vers.push("00");
      vers = vers.map(function(n, i, arr) {
        return n.padStart(2, "0");
      });
      return vers.join("");
    }
    var packedVersionToHumanReadable = function packedVersionToHumanReadable2(n) {
      return [n / 1e4 | 0, (n / 100 | 0) % 100, n % 100].join(".");
    };
    var TARGET_NOT_SUPPORTED = 2147483647;
    var currentNodeVersion = typeof process !== "undefined" && (_process$versions = process.versions) !== null && _process$versions !== void 0 && _process$versions.node ? humanReadableVersionToPacked(process.versions.node) : TARGET_NOT_SUPPORTED;
    if (currentNodeVersion < 0) {
      throw new Error("This emscripten-generated code requires node v".concat(packedVersionToHumanReadable(0), " (detected v").concat(packedVersionToHumanReadable(currentNodeVersion), ")"));
    }
    var userAgent = typeof navigator !== "undefined" && navigator.userAgent;
    if (!userAgent) {
      return;
    }
    var currentSafariVersion = userAgent.includes("Safari/") && !userAgent.includes("Chrome/") && userAgent.match(/Version\/(\d+\.?\d*\.?\d*)/) ? humanReadableVersionToPacked(userAgent.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : TARGET_NOT_SUPPORTED;
    if (currentSafariVersion < 0) {
      throw new Error("This emscripten-generated code requires Safari v".concat(packedVersionToHumanReadable(0), " (detected v").concat(currentSafariVersion, ")"));
    }
    var currentFirefoxVersion = userAgent.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(userAgent.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : TARGET_NOT_SUPPORTED;
    if (currentFirefoxVersion < 68) {
      throw new Error("This emscripten-generated code requires Firefox v68 (detected v".concat(currentFirefoxVersion, ")"));
    }
    var currentChromeVersion = userAgent.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(userAgent.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : TARGET_NOT_SUPPORTED;
    if (currentChromeVersion < 80) {
      throw new Error("This emscripten-generated code requires Chrome v80 (detected v".concat(currentChromeVersion, ")"));
    }
  })();
  var Module = moduleArg;
  var ENVIRONMENT_IS_WEB = !!globalThis.window;
  var ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope;
  var ENVIRONMENT_IS_NODE = ((_globalThis$process = globalThis.process) === null || _globalThis$process === void 0 || (_globalThis$process = _globalThis$process.versions) === null || _globalThis$process === void 0 ? void 0 : _globalThis$process.node) && ((_globalThis$process2 = globalThis.process) === null || _globalThis$process2 === void 0 ? void 0 : _globalThis$process2.type) != "renderer";
  var ENVIRONMENT_IS_SHELL = !ENVIRONMENT_IS_WEB && !ENVIRONMENT_IS_NODE && !ENVIRONMENT_IS_WORKER;
  if (!Module["expectedDataFileDownloads"]) Module["expectedDataFileDownloads"] = 0;
  Module["expectedDataFileDownloads"]++;
  (function() {
    var isPthread = typeof ENVIRONMENT_IS_PTHREAD != "undefined" && ENVIRONMENT_IS_PTHREAD;
    var isWasmWorker = typeof ENVIRONMENT_IS_WASM_WORKER != "undefined" && ENVIRONMENT_IS_WASM_WORKER;
    if (isPthread || isWasmWorker) return;
    function loadPackage(_x) {
      return _loadPackage.apply(this, arguments);
    }
    function _loadPackage() {
      _loadPackage = _asyncToGenerator(_regenerator().m(function _callee4(metadata) {
        var PACKAGE_PATH, PACKAGE_NAME, REMOTE_PACKAGE_BASE, REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE, fetchRemotePackage, _fetchRemotePackage, fetchPromise, fetched, runWithFS, _runWithFS;
        return _regenerator().w(function(_context4) {
          while (1) switch (_context4.n) {
            case 0:
              _runWithFS = function _runWithFS3() {
                _runWithFS = _asyncToGenerator(_regenerator().m(function _callee3(Module2) {
                  var assert2, _iterator, _step, file, name, processPackageData, _processPackageData;
                  return _regenerator().w(function(_context3) {
                    while (1) switch (_context3.n) {
                      case 0:
                        _processPackageData = function _processPackageData3() {
                          _processPackageData = _asyncToGenerator(_regenerator().m(function _callee2(arrayBuffer) {
                            var byteArray, _iterator2, _step2, file2, name2, data;
                            return _regenerator().w(function(_context2) {
                              while (1) switch (_context2.n) {
                                case 0:
                                  assert2(arrayBuffer, "Loading data file failed.");
                                  assert2(arrayBuffer.constructor.name === ArrayBuffer.name, "bad input to processPackageData " + arrayBuffer.constructor.name);
                                  byteArray = new Uint8Array(arrayBuffer);
                                  _iterator2 = _createForOfIteratorHelper(metadata["files"]);
                                  try {
                                    for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
                                      file2 = _step2.value;
                                      name2 = file2["filename"];
                                      data = byteArray.subarray(file2["start"], file2["end"]);
                                      Module2["FS_createDataFile"](name2, null, data, true, true, true);
                                      Module2["removeRunDependency"]("fp ".concat(name2));
                                    }
                                  } catch (err2) {
                                    _iterator2.e(err2);
                                  } finally {
                                    _iterator2.f();
                                  }
                                  Module2["removeRunDependency"]("datafile_/Users/sebastianmattar/projects/surge/surge/www/surge-wasm.data");
                                case 1:
                                  return _context2.a(2);
                              }
                            }, _callee2);
                          }));
                          return _processPackageData.apply(this, arguments);
                        };
                        processPackageData = function _processPackageData2(_x5) {
                          return _processPackageData.apply(this, arguments);
                        };
                        assert2 = function _assert(check, msg) {
                          if (!check) throw new Error(msg);
                        };
                        Module2["FS_createPath"]("/", "surge-data", true, true);
                        Module2["FS_createPath"]("/surge-data", "patches_factory", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Basses", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Brass", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Chords", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "FX", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Keys", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Leads", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "MPE", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Pads", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Percussion", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Plucks", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Polysynths", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Sequences", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Splits", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Templates", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Tutorials", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory/Tutorials", "Formula Modulator", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Vocoder", true, true);
                        Module2["FS_createPath"]("/surge-data/patches_factory", "Winds", true, true);
                        Module2["FS_createPath"]("/surge-data", "wavetables", true, true);
                        Module2["FS_createPath"]("/surge-data/wavetables", "Basic", true, true);
                        Module2["FS_createPath"]("/surge-data/wavetables", "Generated", true, true);
                        Module2["FS_createPath"]("/surge-data/wavetables", "Oneshot", true, true);
                        Module2["FS_createPath"]("/surge-data/wavetables", "Rhythmic", true, true);
                        Module2["FS_createPath"]("/surge-data/wavetables", "Sampled", true, true);
                        Module2["FS_createPath"]("/surge-data/wavetables", "Scripted", true, true);
                        Module2["FS_createPath"]("/surge-data/wavetables/Scripted", "Additive", true, true);
                        Module2["FS_createPath"]("/surge-data/wavetables", "Waldorf", true, true);
                        _iterator = _createForOfIteratorHelper(metadata["files"]);
                        try {
                          for (_iterator.s(); !(_step = _iterator.n()).done; ) {
                            file = _step.value;
                            name = file["filename"];
                            Module2["addRunDependency"]("fp ".concat(name));
                          }
                        } catch (err2) {
                          _iterator.e(err2);
                        } finally {
                          _iterator.f();
                        }
                        Module2["addRunDependency"]("datafile_/Users/sebastianmattar/projects/surge/surge/www/surge-wasm.data");
                        if (!Module2["preloadResults"]) Module2["preloadResults"] = {};
                        Module2["preloadResults"][PACKAGE_NAME] = { fromCache: false };
                        if (fetched) {
                          _context3.n = 2;
                          break;
                        }
                        _context3.n = 1;
                        return fetchPromise;
                      case 1:
                        fetched = _context3.v;
                      case 2:
                        processPackageData(fetched);
                      case 3:
                        return _context3.a(2);
                    }
                  }, _callee3);
                }));
                return _runWithFS.apply(this, arguments);
              };
              runWithFS = function _runWithFS2(_x4) {
                return _runWithFS.apply(this, arguments);
              };
              _fetchRemotePackage = function _fetchRemotePackage3() {
                _fetchRemotePackage = _asyncToGenerator(_regenerator().m(function _callee(packageName, packageSize) {
                  var response, chunks, headers, total, loaded, reader, _yield$reader$read, done, value, totalLoaded, totalSize, _i, _Object$values, download, packageData, offset, _i2, _chunks, chunk, _t;
                  return _regenerator().w(function(_context) {
                    while (1) switch (_context.p = _context.n) {
                      case 0:
                        if (!Module["dataFileDownloads"]) Module["dataFileDownloads"] = {};
                        _context.p = 1;
                        _context.n = 2;
                        return fetch(packageName);
                      case 2:
                        response = _context.v;
                        _context.n = 4;
                        break;
                      case 3:
                        _context.p = 3;
                        _t = _context.v;
                        throw new Error("Network Error: ".concat(packageName), { e: _t });
                      case 4:
                        if (response.ok) {
                          _context.n = 5;
                          break;
                        }
                        throw new Error("".concat(response.status, ": ").concat(response.url));
                      case 5:
                        chunks = [];
                        headers = response.headers;
                        total = Number(headers.get("Content-Length") || packageSize);
                        loaded = 0;
                        Module["setStatus"] && Module["setStatus"]("Downloading data...");
                        reader = response.body.getReader();
                      case 6:
                        if (false) {
                          _context.n = 9;
                          break;
                        }
                        _context.n = 7;
                        return reader.read();
                      case 7:
                        _yield$reader$read = _context.v;
                        done = _yield$reader$read.done;
                        value = _yield$reader$read.value;
                        if (!done) {
                          _context.n = 8;
                          break;
                        }
                        return _context.a(3, 9);
                      case 8:
                        chunks.push(value);
                        loaded += value.length;
                        Module["dataFileDownloads"][packageName] = { loaded, total };
                        totalLoaded = 0;
                        totalSize = 0;
                        for (_i = 0, _Object$values = Object.values(Module["dataFileDownloads"]); _i < _Object$values.length; _i++) {
                          download = _Object$values[_i];
                          totalLoaded += download.loaded;
                          totalSize += download.total;
                        }
                        Module["setStatus"] && Module["setStatus"]("Downloading data... (".concat(totalLoaded, "/").concat(totalSize, ")"));
                        _context.n = 6;
                        break;
                      case 9:
                        packageData = new Uint8Array(chunks.map(function(c) {
                          return c.length;
                        }).reduce(function(a, b) {
                          return a + b;
                        }, 0));
                        offset = 0;
                        for (_i2 = 0, _chunks = chunks; _i2 < _chunks.length; _i2++) {
                          chunk = _chunks[_i2];
                          packageData.set(chunk, offset);
                          offset += chunk.length;
                        }
                        return _context.a(2, packageData.buffer);
                    }
                  }, _callee, null, [[1, 3]]);
                }));
                return _fetchRemotePackage.apply(this, arguments);
              };
              fetchRemotePackage = function _fetchRemotePackage2(_x2, _x3) {
                return _fetchRemotePackage.apply(this, arguments);
              };
              PACKAGE_PATH = "";
              if ((typeof window === "undefined" ? "undefined" : _typeof(window)) === "object") {
                PACKAGE_PATH = window["encodeURIComponent"](window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/")) + "/");
              } else if (typeof process === "undefined" && typeof location !== "undefined") {
                PACKAGE_PATH = encodeURIComponent(location.pathname.substring(0, location.pathname.lastIndexOf("/")) + "/");
              }
              PACKAGE_NAME = "/Users/sebastianmattar/projects/surge/surge/www/surge-wasm.data";
              REMOTE_PACKAGE_BASE = "surge-wasm.data";
              REMOTE_PACKAGE_NAME = Module["locateFile"] ? Module["locateFile"](REMOTE_PACKAGE_BASE, "") : REMOTE_PACKAGE_BASE;
              REMOTE_PACKAGE_SIZE = metadata["remote_package_size"];
              fetched = Module["getPreloadedPackage"] && Module["getPreloadedPackage"](REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);
              if (!fetched) {
                fetchPromise = fetchRemotePackage(REMOTE_PACKAGE_NAME, REMOTE_PACKAGE_SIZE);
              }
              if (Module["calledRun"]) {
                runWithFS(Module);
              } else {
                if (!Module["preRun"]) Module["preRun"] = [];
                Module["preRun"].push(runWithFS);
              }
            case 1:
              return _context4.a(2);
          }
        }, _callee4);
      }));
      return _loadPackage.apply(this, arguments);
    }
    loadPackage({ files: [{ filename: "/surge-data/patches_factory/Basses/Attacky.fxp", start: 0, end: 23212 }, { filename: "/surge-data/patches_factory/Basses/Bass 1.fxp", start: 23212, end: 50582 }, { filename: "/surge-data/patches_factory/Basses/Bass 2.fxp", start: 50582, end: 82140 }, { filename: "/surge-data/patches_factory/Basses/Bass 3.fxp", start: 82140, end: 114124 }, { filename: "/surge-data/patches_factory/Basses/Bass 4.fxp", start: 114124, end: 137948 }, { filename: "/surge-data/patches_factory/Basses/Bass 5.fxp", start: 137948, end: 185326 }, { filename: "/surge-data/patches_factory/Basses/Behemoth.fxp", start: 185326, end: 216041 }, { filename: "/surge-data/patches_factory/Basses/Crush Bass.fxp", start: 216041, end: 239356 }, { filename: "/surge-data/patches_factory/Basses/Deep End.fxp", start: 239356, end: 270317 }, { filename: "/surge-data/patches_factory/Basses/Digibass.fxp", start: 270317, end: 306330 }, { filename: "/surge-data/patches_factory/Basses/Dist Bass 1.fxp", start: 306330, end: 337066 }, { filename: "/surge-data/patches_factory/Basses/Dist Bass 2.fxp", start: 337066, end: 369118 }, { filename: "/surge-data/patches_factory/Basses/Distorted Bass.fxp", start: 369118, end: 399702 }, { filename: "/surge-data/patches_factory/Basses/Distorted FM.fxp", start: 399702, end: 431104 }, { filename: "/surge-data/patches_factory/Basses/Distorted MW.fxp", start: 431104, end: 467610 }, { filename: "/surge-data/patches_factory/Basses/Doomsday.fxp", start: 467610, end: 534362 }, { filename: "/surge-data/patches_factory/Basses/E-Bass.fxp", start: 534362, end: 568436 }, { filename: "/surge-data/patches_factory/Basses/Eighties Drone.fxp", start: 568436, end: 599138 }, { filename: "/surge-data/patches_factory/Basses/Evilous.fxp", start: 599138, end: 630323 }, { filename: "/surge-data/patches_factory/Basses/FM Bass 1.fxp", start: 630323, end: 665656 }, { filename: "/surge-data/patches_factory/Basses/FM Bass 2.fxp", start: 665656, end: 695962 }, { filename: "/surge-data/patches_factory/Basses/FM Bass 3.fxp", start: 695962, end: 727403 }, { filename: "/surge-data/patches_factory/Basses/FM Bass 4.fxp", start: 727403, end: 750875 }, { filename: "/surge-data/patches_factory/Basses/FM Bass 5.fxp", start: 750875, end: 781833 }, { filename: "/surge-data/patches_factory/Basses/FM Bass 6.fxp", start: 781833, end: 805128 }, { filename: "/surge-data/patches_factory/Basses/FM Combo.fxp", start: 805128, end: 836797 }, { filename: "/surge-data/patches_factory/Basses/FM Slap.fxp", start: 836797, end: 860144 }, { filename: "/surge-data/patches_factory/Basses/Fingered.fxp", start: 860144, end: 896343 }, { filename: "/surge-data/patches_factory/Basses/Helmeto.fxp", start: 896343, end: 919436 }, { filename: "/surge-data/patches_factory/Basses/Lord Sawtooth.fxp", start: 919436, end: 950277 }, { filename: "/surge-data/patches_factory/Basses/Mellow.fxp", start: 950277, end: 981649 }, { filename: "/surge-data/patches_factory/Basses/Metal Square.fxp", start: 981649, end: 1005655 }, { filename: "/surge-data/patches_factory/Basses/Mmm... Pointy!.fxp", start: 1005655, end: 1029976 }, { filename: "/surge-data/patches_factory/Basses/Piano Bass.fxp", start: 1029976, end: 1105006 }, { filename: "/surge-data/patches_factory/Basses/Plain.fxp", start: 1105006, end: 1135929 }, { filename: "/surge-data/patches_factory/Basses/Ring Mayhem.fxp", start: 1135929, end: 1159534 }, { filename: "/surge-data/patches_factory/Basses/Rubber Bass.fxp", start: 1159534, end: 1190330 }, { filename: "/surge-data/patches_factory/Basses/Rumble.fxp", start: 1190330, end: 1214091 }, { filename: "/surge-data/patches_factory/Basses/Saw Lo-Fi.fxp", start: 1214091, end: 1244938 }, { filename: "/surge-data/patches_factory/Basses/Schnell.fxp", start: 1244938, end: 1268937 }, { filename: "/surge-data/patches_factory/Basses/Slow.fxp", start: 1268937, end: 1299888 }, { filename: "/surge-data/patches_factory/Basses/Smoothie.fxp", start: 1299888, end: 1330787 }, { filename: "/surge-data/patches_factory/Basses/Square Bass.fxp", start: 1330787, end: 1356567 }, { filename: "/surge-data/patches_factory/Basses/Squared.fxp", start: 1356567, end: 1387172 }, { filename: "/surge-data/patches_factory/Basses/Stable.fxp", start: 1387172, end: 1417477 }, { filename: "/surge-data/patches_factory/Basses/Static 1.fxp", start: 1417477, end: 1456632 }, { filename: "/surge-data/patches_factory/Basses/Static 2.fxp", start: 1456632, end: 1495216 }, { filename: "/surge-data/patches_factory/Basses/Stone.fxp", start: 1495216, end: 1525447 }, { filename: "/surge-data/patches_factory/Basses/Sub 1.fxp", start: 1525447, end: 1550589 }, { filename: "/surge-data/patches_factory/Basses/Sub 2.fxp", start: 1550589, end: 1581675 }, { filename: "/surge-data/patches_factory/Basses/Sub 3.fxp", start: 1581675, end: 1612308 }, { filename: "/surge-data/patches_factory/Basses/Sub 4.fxp", start: 1612308, end: 1642346 }, { filename: "/surge-data/patches_factory/Basses/Sub Square.fxp", start: 1642346, end: 1665544 }, { filename: "/surge-data/patches_factory/Basses/Tacky 1.fxp", start: 1665544, end: 1696528 }, { filename: "/surge-data/patches_factory/Basses/Tacky 2.fxp", start: 1696528, end: 1727441 }, { filename: "/surge-data/patches_factory/Basses/Theme.fxp", start: 1727441, end: 1767221 }, { filename: "/surge-data/patches_factory/Basses/WT Bass.fxp", start: 1767221, end: 1800362 }, { filename: "/surge-data/patches_factory/Basses/Wide Bassline.fxp", start: 1800362, end: 1831465 }, { filename: "/surge-data/patches_factory/Basses/Width.fxp", start: 1831465, end: 1864044 }, { filename: "/surge-data/patches_factory/Brass/Brassy.fxp", start: 1864044, end: 1889184 }, { filename: "/surge-data/patches_factory/Brass/Buggy Brass.fxp", start: 1889184, end: 1913782 }, { filename: "/surge-data/patches_factory/Brass/Crisp Noise Brass.fxp", start: 1913782, end: 1941603 }, { filename: "/surge-data/patches_factory/Brass/JX-10 Double Brass.fxp", start: 1941603, end: 1966559 }, { filename: "/surge-data/patches_factory/Brass/OB-8 Jump.fxp", start: 1966559, end: 1991512 }, { filename: "/surge-data/patches_factory/Brass/Plastic Brass.fxp", start: 1991512, end: 2018912 }, { filename: "/surge-data/patches_factory/Brass/Reso Brassy.fxp", start: 2018912, end: 2043869 }, { filename: "/surge-data/patches_factory/Brass/Synth Brass 1.fxp", start: 2043869, end: 2070712 }, { filename: "/surge-data/patches_factory/Brass/Synth Brass 2.fxp", start: 2070712, end: 2101339 }, { filename: "/surge-data/patches_factory/Brass/Synth Brass 3.fxp", start: 2101339, end: 2129146 }, { filename: "/surge-data/patches_factory/Brass/Toto Brass.fxp", start: 2129146, end: 2154102 }, { filename: "/surge-data/patches_factory/Chords/Inharmonic Stab.fxp", start: 2154102, end: 2177559 }, { filename: "/surge-data/patches_factory/Chords/Maj-Min Saw.fxp", start: 2177559, end: 2227667 }, { filename: "/surge-data/patches_factory/Chords/Maj-Min Stab.fxp", start: 2227667, end: 2250822 }, { filename: "/surge-data/patches_factory/Chords/Major 7 MkI.fxp", start: 2250822, end: 2282184 }, { filename: "/surge-data/patches_factory/Chords/Major 7 MkII.fxp", start: 2282184, end: 2313726 }, { filename: "/surge-data/patches_factory/Chords/Minor 7.fxp", start: 2313726, end: 2345088 }, { filename: "/surge-data/patches_factory/Chords/Minor Chord Retro Stab.fxp", start: 2345088, end: 2384542 }, { filename: "/surge-data/patches_factory/Chords/Tek Stab.fxp", start: 2384542, end: 2408707 }, { filename: "/surge-data/patches_factory/FX/Aggero.fxp", start: 2408707, end: 2449824 }, { filename: "/surge-data/patches_factory/FX/Alarm.fxp", start: 2449824, end: 2490863 }, { filename: "/surge-data/patches_factory/FX/Aliens.fxp", start: 2490863, end: 2580129 }, { filename: "/surge-data/patches_factory/FX/Bork.fxp", start: 2580129, end: 2619689 }, { filename: "/surge-data/patches_factory/FX/Busy.fxp", start: 2619689, end: 2642746 }, { filename: "/surge-data/patches_factory/FX/Chaotry.fxp", start: 2642746, end: 2683140 }, { filename: "/surge-data/patches_factory/FX/Crackling.fxp", start: 2683140, end: 2714964 }, { filename: "/surge-data/patches_factory/FX/DTMF.fxp", start: 2714964, end: 2738652 }, { filename: "/surge-data/patches_factory/FX/Damage Dealer.fxp", start: 2738652, end: 2762725 }, { filename: "/surge-data/patches_factory/FX/Die-ie-ie.fxp", start: 2762725, end: 2786105 }, { filename: "/surge-data/patches_factory/FX/Dishonest.fxp", start: 2786105, end: 2834788 }, { filename: "/surge-data/patches_factory/FX/Evil Sucker Seq.fxp", start: 2834788, end: 2859395 }, { filename: "/surge-data/patches_factory/FX/Fireworks.fxp", start: 2859395, end: 2891387 }, { filename: "/surge-data/patches_factory/FX/Fry's Holophoner.fxp", start: 2891387, end: 2922639 }, { filename: "/surge-data/patches_factory/FX/Geiger.fxp", start: 2922639, end: 2953898 }, { filename: "/surge-data/patches_factory/FX/Harm.fxp", start: 2953898, end: 2977494 }, { filename: "/surge-data/patches_factory/FX/Health Care.fxp", start: 2977494, end: 3027766 }, { filename: "/surge-data/patches_factory/FX/Metal Pluck.fxp", start: 3027766, end: 3051439 }, { filename: "/surge-data/patches_factory/FX/Radio Noise.fxp", start: 3051439, end: 3091162 }, { filename: "/surge-data/patches_factory/FX/Rather Low.fxp", start: 3091162, end: 3115018 }, { filename: "/surge-data/patches_factory/FX/Space Adventure 1.fxp", start: 3115018, end: 3139101 }, { filename: "/surge-data/patches_factory/FX/Space Adventure 2.fxp", start: 3139101, end: 3164371 }, { filename: "/surge-data/patches_factory/FX/Space Cadet.fxp", start: 3164371, end: 3188461 }, { filename: "/surge-data/patches_factory/FX/Spooky Fish.fxp", start: 3188461, end: 3448528 }, { filename: "/surge-data/patches_factory/FX/Unsettler.fxp", start: 3448528, end: 3472190 }, { filename: "/surge-data/patches_factory/FX/Vinyl.fxp", start: 3472190, end: 3495264 }, { filename: "/surge-data/patches_factory/FX/XG Stardust.fxp", start: 3495264, end: 3527296 }, { filename: "/surge-data/patches_factory/Keys/Artificial 1.fxp", start: 3527296, end: 3566217 }, { filename: "/surge-data/patches_factory/Keys/Artificial 2.fxp", start: 3566217, end: 3605193 }, { filename: "/surge-data/patches_factory/Keys/Church.fxp", start: 3605193, end: 3631984 }, { filename: "/surge-data/patches_factory/Keys/Circus 1.fxp", start: 3631984, end: 3655632 }, { filename: "/surge-data/patches_factory/Keys/Circus 2.fxp", start: 3655632, end: 3679326 }, { filename: "/surge-data/patches_factory/Keys/DX EP.fxp", start: 3679326, end: 3703806 }, { filename: "/surge-data/patches_factory/Keys/Digi Harpsi.fxp", start: 3703806, end: 3735651 }, { filename: "/surge-data/patches_factory/Keys/Dirt.fxp", start: 3735651, end: 3775824 }, { filename: "/surge-data/patches_factory/Keys/EP 1.fxp", start: 3775824, end: 3801622 }, { filename: "/surge-data/patches_factory/Keys/EP 2.fxp", start: 3801622, end: 3827984 }, { filename: "/surge-data/patches_factory/Keys/Experiment.fxp", start: 3827984, end: 3984026 }, { filename: "/surge-data/patches_factory/Keys/House Organ.fxp", start: 3984026, end: 4012022 }, { filename: "/surge-data/patches_factory/Keys/Organ 1.fxp", start: 4012022, end: 4040840 }, { filename: "/surge-data/patches_factory/Keys/Organ 2.fxp", start: 4040840, end: 4065447 }, { filename: "/surge-data/patches_factory/Keys/Organ 3.fxp", start: 4065447, end: 4122134 }, { filename: "/surge-data/patches_factory/Keys/Soft Suitcase.fxp", start: 4122134, end: 4146609 }, { filename: "/surge-data/patches_factory/Leads/Acidofil.fxp", start: 4146609, end: 4178152 }, { filename: "/surge-data/patches_factory/Leads/Agroculture.fxp", start: 4178152, end: 4210300 }, { filename: "/surge-data/patches_factory/Leads/Asymptote.fxp", start: 4210300, end: 4242362 }, { filename: "/surge-data/patches_factory/Leads/Bad Childhood.fxp", start: 4242362, end: 4273960 }, { filename: "/surge-data/patches_factory/Leads/Banjo Remains.fxp", start: 4273960, end: 4309507 }, { filename: "/surge-data/patches_factory/Leads/Banter.fxp", start: 4309507, end: 4341378 }, { filename: "/surge-data/patches_factory/Leads/Bee.fxp", start: 4341378, end: 4372859 }, { filename: "/surge-data/patches_factory/Leads/Bitten.fxp", start: 4372859, end: 4403285 }, { filename: "/surge-data/patches_factory/Leads/Boll.fxp", start: 4403285, end: 4434266 }, { filename: "/surge-data/patches_factory/Leads/Broken One.fxp", start: 4434266, end: 4465084 }, { filename: "/surge-data/patches_factory/Leads/Butter.fxp", start: 4465084, end: 4496055 }, { filename: "/surge-data/patches_factory/Leads/Caveman.fxp", start: 4496055, end: 4527841 }, { filename: "/surge-data/patches_factory/Leads/Cell.fxp", start: 4527841, end: 4575585 }, { filename: "/surge-data/patches_factory/Leads/Chatter.fxp", start: 4575585, end: 4607438 }, { filename: "/surge-data/patches_factory/Leads/Classic Lead 1.fxp", start: 4607438, end: 4637831 }, { filename: "/surge-data/patches_factory/Leads/Classic Lead 2.fxp", start: 4637831, end: 4669024 }, { filename: "/surge-data/patches_factory/Leads/Classical.fxp", start: 4669024, end: 4700993 }, { filename: "/surge-data/patches_factory/Leads/Clean Shit.fxp", start: 4700993, end: 4739471 }, { filename: "/surge-data/patches_factory/Leads/Condom.fxp", start: 4739471, end: 4770526 }, { filename: "/surge-data/patches_factory/Leads/Cottage.fxp", start: 4770526, end: 4835217 }, { filename: "/surge-data/patches_factory/Leads/Cray.fxp", start: 4835217, end: 4867530 }, { filename: "/surge-data/patches_factory/Leads/Crisp PWM.fxp", start: 4867530, end: 4915827 }, { filename: "/surge-data/patches_factory/Leads/DNA Sequencer.fxp", start: 4915827, end: 4947522 }, { filename: "/surge-data/patches_factory/Leads/Digi It.fxp", start: 4947522, end: 4978341 }, { filename: "/surge-data/patches_factory/Leads/Digi Portalead.fxp", start: 4978341, end: 5009450 }, { filename: "/surge-data/patches_factory/Leads/Distortionworks.fxp", start: 5009450, end: 5042151 }, { filename: "/surge-data/patches_factory/Leads/Dome.fxp", start: 5042151, end: 5072995 }, { filename: "/surge-data/patches_factory/Leads/Duck and Cover.fxp", start: 5072995, end: 5104936 }, { filename: "/surge-data/patches_factory/Leads/Eight.fxp", start: 5104936, end: 5134917 }, { filename: "/surge-data/patches_factory/Leads/Etwas.fxp", start: 5134917, end: 5166540 }, { filename: "/surge-data/patches_factory/Leads/FM Is Growing On Me.fxp", start: 5166540, end: 5197419 }, { filename: "/surge-data/patches_factory/Leads/FM Rock.fxp", start: 5197419, end: 5226102 }, { filename: "/surge-data/patches_factory/Leads/Fairy.fxp", start: 5226102, end: 5265983 }, { filename: "/surge-data/patches_factory/Leads/Flawed Science.fxp", start: 5265983, end: 5297618 }, { filename: "/surge-data/patches_factory/Leads/Fluff.fxp", start: 5297618, end: 5328427 }, { filename: "/surge-data/patches_factory/Leads/Formant Pulse.fxp", start: 5328427, end: 5368015 }, { filename: "/surge-data/patches_factory/Leads/Fuji.fxp", start: 5368015, end: 5399874 }, { filename: "/surge-data/patches_factory/Leads/Fundament.fxp", start: 5399874, end: 5446387 }, { filename: "/surge-data/patches_factory/Leads/Fyllo Dual.fxp", start: 5446387, end: 5478392 }, { filename: "/surge-data/patches_factory/Leads/Gallium Arsenic.fxp", start: 5478392, end: 5526055 }, { filename: "/surge-data/patches_factory/Leads/Generic.fxp", start: 5526055, end: 5558009 }, { filename: "/surge-data/patches_factory/Leads/Gliss Lead.fxp", start: 5558009, end: 5653856 }, { filename: "/surge-data/patches_factory/Leads/Harsh.fxp", start: 5653856, end: 5685915 }, { filename: "/surge-data/patches_factory/Leads/Harsher.fxp", start: 5685915, end: 5718234 }, { filename: "/surge-data/patches_factory/Leads/Hippo.fxp", start: 5718234, end: 5749216 }, { filename: "/surge-data/patches_factory/Leads/Hof.fxp", start: 5749216, end: 5781032 }, { filename: "/surge-data/patches_factory/Leads/In The Distance.fxp", start: 5781032, end: 5812589 }, { filename: "/surge-data/patches_factory/Leads/Kilkenny.fxp", start: 5812589, end: 5860820 }, { filename: "/surge-data/patches_factory/Leads/Koala 1.fxp", start: 5860820, end: 5891648 }, { filename: "/surge-data/patches_factory/Leads/Koala 2.fxp", start: 5891648, end: 5922300 }, { filename: "/surge-data/patches_factory/Leads/Kurasu.fxp", start: 5922300, end: 5953352 }, { filename: "/surge-data/patches_factory/Leads/Labcoat.fxp", start: 5953352, end: 5985065 }, { filename: "/surge-data/patches_factory/Leads/Later.fxp", start: 5985065, end: 6086561 }, { filename: "/surge-data/patches_factory/Leads/Legoland.fxp", start: 6086561, end: 6120748 }, { filename: "/surge-data/patches_factory/Leads/Lera.fxp", start: 6120748, end: 6168453 }, { filename: "/surge-data/patches_factory/Leads/Light.fxp", start: 6168453, end: 6199947 }, { filename: "/surge-data/patches_factory/Leads/Log Log.fxp", start: 6199947, end: 6231883 }, { filename: "/surge-data/patches_factory/Leads/Long Stocking.fxp", start: 6231883, end: 6263506 }, { filename: "/surge-data/patches_factory/Leads/Markov.fxp", start: 6263506, end: 6311854 }, { filename: "/surge-data/patches_factory/Leads/Moogy Saw.fxp", start: 6311854, end: 6343187 }, { filename: "/surge-data/patches_factory/Leads/Mosquito.fxp", start: 6343187, end: 6397304 }, { filename: "/surge-data/patches_factory/Leads/Motion.fxp", start: 6397304, end: 6428414 }, { filename: "/surge-data/patches_factory/Leads/Mundane.fxp", start: 6428414, end: 6459424 }, { filename: "/surge-data/patches_factory/Leads/Nastyfication.fxp", start: 6459424, end: 6499220 }, { filename: "/surge-data/patches_factory/Leads/Not Nearly As Harsh.fxp", start: 6499220, end: 6530572 }, { filename: "/surge-data/patches_factory/Leads/Octave Dodger.fxp", start: 6530572, end: 6563254 }, { filename: "/surge-data/patches_factory/Leads/Oldest Trick In The Book MW.fxp", start: 6563254, end: 6594087 }, { filename: "/surge-data/patches_factory/Leads/Organ Donor.fxp", start: 6594087, end: 6630210 }, { filename: "/surge-data/patches_factory/Leads/Owl.fxp", start: 6630210, end: 6661365 }, { filename: "/surge-data/patches_factory/Leads/Panda.fxp", start: 6661365, end: 6693700 }, { filename: "/surge-data/patches_factory/Leads/Pet.fxp", start: 6693700, end: 6734014 }, { filename: "/surge-data/patches_factory/Leads/Phase Pass.fxp", start: 6734014, end: 6765581 }, { filename: "/surge-data/patches_factory/Leads/Photon.fxp", start: 6765581, end: 6798534 }, { filename: "/surge-data/patches_factory/Leads/Play Nice.fxp", start: 6798534, end: 6830133 }, { filename: "/surge-data/patches_factory/Leads/Probability.fxp", start: 6830133, end: 6862074 }, { filename: "/surge-data/patches_factory/Leads/Qealchee.fxp", start: 6862074, end: 6893165 }, { filename: "/surge-data/patches_factory/Leads/Quick Basic.fxp", start: 6893165, end: 6917569 }, { filename: "/surge-data/patches_factory/Leads/Quirp.fxp", start: 6917569, end: 6948471 }, { filename: "/surge-data/patches_factory/Leads/Quiz.fxp", start: 6948471, end: 6979032 }, { filename: "/surge-data/patches_factory/Leads/Radon.fxp", start: 6979032, end: 7010863 }, { filename: "/surge-data/patches_factory/Leads/Resofest 1.fxp", start: 7010863, end: 7042510 }, { filename: "/surge-data/patches_factory/Leads/Resofest 2.fxp", start: 7042510, end: 7074225 }, { filename: "/surge-data/patches_factory/Leads/Resofest 3.fxp", start: 7074225, end: 7105131 }, { filename: "/surge-data/patches_factory/Leads/Resofest 4.fxp", start: 7105131, end: 7136709 }, { filename: "/surge-data/patches_factory/Leads/Riemann.fxp", start: 7136709, end: 7168626 }, { filename: "/surge-data/patches_factory/Leads/Rough.fxp", start: 7168626, end: 7199516 }, { filename: "/surge-data/patches_factory/Leads/Rundfunk Funk.fxp", start: 7199516, end: 7231881 }, { filename: "/surge-data/patches_factory/Leads/Saw Octaves.fxp", start: 7231881, end: 7264177 }, { filename: "/surge-data/patches_factory/Leads/Scooped.fxp", start: 7264177, end: 7295801 }, { filename: "/surge-data/patches_factory/Leads/Scream Lead.fxp", start: 7295801, end: 7329271 }, { filename: "/surge-data/patches_factory/Leads/Screamer.fxp", start: 7329271, end: 7353040 }, { filename: "/surge-data/patches_factory/Leads/Screamy Verby.fxp", start: 7353040, end: 7392236 }, { filename: "/surge-data/patches_factory/Leads/Semi-clip.fxp", start: 7392236, end: 7424653 }, { filename: "/surge-data/patches_factory/Leads/Serial.fxp", start: 7424653, end: 7459275 }, { filename: "/surge-data/patches_factory/Leads/Shanai.fxp", start: 7459275, end: 7492678 }, { filename: "/surge-data/patches_factory/Leads/Sharpish.fxp", start: 7492678, end: 7523992 }, { filename: "/surge-data/patches_factory/Leads/Sheep Clothing MW.fxp", start: 7523992, end: 7555643 }, { filename: "/surge-data/patches_factory/Leads/Simple ATC.fxp", start: 7555643, end: 7597357 }, { filename: "/surge-data/patches_factory/Leads/Simpler Times.fxp", start: 7597357, end: 7628407 }, { filename: "/surge-data/patches_factory/Leads/Sine Lead.fxp", start: 7628407, end: 7659340 }, { filename: "/surge-data/patches_factory/Leads/Sine-Saw Acidish.fxp", start: 7659340, end: 7706512 }, { filename: "/surge-data/patches_factory/Leads/Smoothness World Cup.fxp", start: 7706512, end: 7738063 }, { filename: "/surge-data/patches_factory/Leads/Smoothy Hollow.fxp", start: 7738063, end: 7771051 }, { filename: "/surge-data/patches_factory/Leads/Somewhere MW.fxp", start: 7771051, end: 7844482 }, { filename: "/surge-data/patches_factory/Leads/Square.fxp", start: 7844482, end: 7874567 }, { filename: "/surge-data/patches_factory/Leads/Squelch.fxp", start: 7874567, end: 7905832 }, { filename: "/surge-data/patches_factory/Leads/Squiggly.fxp", start: 7905832, end: 7941394 }, { filename: "/surge-data/patches_factory/Leads/Stepmother.fxp", start: 7941394, end: 7973466 }, { filename: "/surge-data/patches_factory/Leads/Sweepy.fxp", start: 7973466, end: 8004817 }, { filename: "/surge-data/patches_factory/Leads/Sync Harmonics.fxp", start: 8004817, end: 8036679 }, { filename: "/surge-data/patches_factory/Leads/Sync Lead.fxp", start: 8036679, end: 8068199 }, { filename: "/surge-data/patches_factory/Leads/Synth Guitar 1.fxp", start: 8068199, end: 8100242 }, { filename: "/surge-data/patches_factory/Leads/Synth Guitar 2.fxp", start: 8100242, end: 8132648 }, { filename: "/surge-data/patches_factory/Leads/Talky 1 MW.fxp", start: 8132648, end: 8163733 }, { filename: "/surge-data/patches_factory/Leads/Talky 2 MW.fxp", start: 8163733, end: 8195739 }, { filename: "/surge-data/patches_factory/Leads/Tank Top.fxp", start: 8195739, end: 8235915 }, { filename: "/surge-data/patches_factory/Leads/Tight Bassline.fxp", start: 8235915, end: 8266933 }, { filename: "/surge-data/patches_factory/Leads/Tok.fxp", start: 8266933, end: 8300214 }, { filename: "/surge-data/patches_factory/Leads/Tolk.fxp", start: 8300214, end: 8332511 }, { filename: "/surge-data/patches_factory/Leads/Triple.fxp", start: 8332511, end: 8363233 }, { filename: "/surge-data/patches_factory/Leads/Turbo Solo.fxp", start: 8363233, end: 8394621 }, { filename: "/surge-data/patches_factory/Leads/Turbo.fxp", start: 8394621, end: 8426157 }, { filename: "/surge-data/patches_factory/Leads/Untamed.fxp", start: 8426157, end: 8458210 }, { filename: "/surge-data/patches_factory/Leads/Up Down.fxp", start: 8458210, end: 8489465 }, { filename: "/surge-data/patches_factory/Leads/Very Chorus.fxp", start: 8489465, end: 8520992 }, { filename: "/surge-data/patches_factory/Leads/Violini Solo.fxp", start: 8520992, end: 8556089 }, { filename: "/surge-data/patches_factory/Leads/Vocal Lead.fxp", start: 8556089, end: 8589426 }, { filename: "/surge-data/patches_factory/Leads/WG 01.fxp", start: 8589426, end: 8621184 }, { filename: "/surge-data/patches_factory/Leads/Wombat.fxp", start: 8621184, end: 8653949 }, { filename: "/surge-data/patches_factory/Leads/Zero Zero One.fxp", start: 8653949, end: 8684952 }, { filename: "/surge-data/patches_factory/Leads/\xB5computer.fxp", start: 8684952, end: 8719064 }, { filename: "/surge-data/patches_factory/MPE/Baritonosaurus Saxus.fxp", start: 8719064, end: 8743577 }, { filename: "/surge-data/patches_factory/MPE/Bloom.fxp", start: 8743577, end: 8786224 }, { filename: "/surge-data/patches_factory/MPE/Coteaux du Giennois.fxp", start: 8786224, end: 8811023 }, { filename: "/surge-data/patches_factory/MPE/Lead With A Bell Attack.fxp", start: 8811023, end: 8919057 }, { filename: "/surge-data/patches_factory/MPE/Moving Day In The Caves.fxp", start: 8919057, end: 9011948 }, { filename: "/surge-data/patches_factory/MPE/Pad Plink 'n' Move.fxp", start: 9011948, end: 9161782 }, { filename: "/surge-data/patches_factory/MPE/Sticky.fxp", start: 9161782, end: 9203305 }, { filename: "/surge-data/patches_factory/MPE/The Elephant Told You.fxp", start: 9203305, end: 9228258 }, { filename: "/surge-data/patches_factory/MPE/The Shoebox.fxp", start: 9228258, end: 9303830 }, { filename: "/surge-data/patches_factory/Pads/Alias Pornography.fxp", start: 9303830, end: 9328872 }, { filename: "/surge-data/patches_factory/Pads/Assymetry.fxp", start: 9328872, end: 9364778 }, { filename: "/surge-data/patches_factory/Pads/Bell Pad.fxp", start: 9364778, end: 9422327 }, { filename: "/surge-data/patches_factory/Pads/Bells and Sweep.fxp", start: 9422327, end: 9504888 }, { filename: "/surge-data/patches_factory/Pads/Bright.fxp", start: 9504888, end: 9530063 }, { filename: "/surge-data/patches_factory/Pads/Burden.fxp", start: 9530063, end: 9554885 }, { filename: "/surge-data/patches_factory/Pads/Canadians.fxp", start: 9554885, end: 9647036 }, { filename: "/surge-data/patches_factory/Pads/Choir Pad Thing.fxp", start: 9647036, end: 9673504 }, { filename: "/surge-data/patches_factory/Pads/Chowning.fxp", start: 9673504, end: 9697744 }, { filename: "/surge-data/patches_factory/Pads/Communication.fxp", start: 9697744, end: 9727558 }, { filename: "/surge-data/patches_factory/Pads/Computers In Space.fxp", start: 9727558, end: 9817232 }, { filename: "/surge-data/patches_factory/Pads/Death To Gator.fxp", start: 9817232, end: 9842174 }, { filename: "/surge-data/patches_factory/Pads/Distant.fxp", start: 9842174, end: 9867081 }, { filename: "/surge-data/patches_factory/Pads/Distorted Choir 1.fxp", start: 9867081, end: 9958225 }, { filename: "/surge-data/patches_factory/Pads/Distorted Choir 2.fxp", start: 9958225, end: 10049529 }, { filename: "/surge-data/patches_factory/Pads/Endgame.fxp", start: 10049529, end: 10107525 }, { filename: "/surge-data/patches_factory/Pads/FM Pad.fxp", start: 10107525, end: 10131764 }, { filename: "/surge-data/patches_factory/Pads/Flux Capacitor.fxp", start: 10131764, end: 10156047 }, { filename: "/surge-data/patches_factory/Pads/Formants MW.fxp", start: 10156047, end: 10180860 }, { filename: "/surge-data/patches_factory/Pads/Ghost Pad.fxp", start: 10180860, end: 10206510 }, { filename: "/surge-data/patches_factory/Pads/Gliss Movement.fxp", start: 10206510, end: 10296014 }, { filename: "/surge-data/patches_factory/Pads/Growth.fxp", start: 10296014, end: 10320939 }, { filename: "/surge-data/patches_factory/Pads/Harmonic Sweep.fxp", start: 10320939, end: 10345948 }, { filename: "/surge-data/patches_factory/Pads/Harsh Saw.fxp", start: 10345948, end: 10370402 }, { filename: "/surge-data/patches_factory/Pads/Hmm....fxp", start: 10370402, end: 10426940 }, { filename: "/surge-data/patches_factory/Pads/Legacy.fxp", start: 10426940, end: 10451431 }, { filename: "/surge-data/patches_factory/Pads/Louder.fxp", start: 10451431, end: 10475179 }, { filename: "/surge-data/patches_factory/Pads/MKS-70 Warm Pad.fxp", start: 10475179, end: 10500314 }, { filename: "/surge-data/patches_factory/Pads/MW Pulsating.fxp", start: 10500314, end: 10527602 }, { filename: "/surge-data/patches_factory/Pads/Moody Statement.fxp", start: 10527602, end: 10675692 }, { filename: "/surge-data/patches_factory/Pads/Newton Was Evil.fxp", start: 10675692, end: 10700316 }, { filename: "/surge-data/patches_factory/Pads/Ooh.fxp", start: 10700316, end: 10726569 }, { filename: "/surge-data/patches_factory/Pads/Pad 1.fxp", start: 10726569, end: 10757250 }, { filename: "/surge-data/patches_factory/Pads/Pad 2 MW.fxp", start: 10757250, end: 10840833 }, { filename: "/surge-data/patches_factory/Pads/Pad 3.fxp", start: 10840833, end: 10865545 }, { filename: "/surge-data/patches_factory/Pads/Pad 4.fxp", start: 10865545, end: 10890161 }, { filename: "/surge-data/patches_factory/Pads/Pad 5.fxp", start: 10890161, end: 10914857 }, { filename: "/surge-data/patches_factory/Pads/Pad 6.fxp", start: 10914857, end: 10938836 }, { filename: "/surge-data/patches_factory/Pads/Pad 7.fxp", start: 10938836, end: 10988105 }, { filename: "/surge-data/patches_factory/Pads/Pad 8.fxp", start: 10988105, end: 11013991 }, { filename: "/surge-data/patches_factory/Pads/Primes.fxp", start: 11013991, end: 11104173 }, { filename: "/surge-data/patches_factory/Pads/Retro Choir.fxp", start: 11104173, end: 11135916 }, { filename: "/surge-data/patches_factory/Pads/Ringing.fxp", start: 11135916, end: 11160783 }, { filename: "/surge-data/patches_factory/Pads/Robochoir 1.fxp", start: 11160783, end: 11187516 }, { filename: "/surge-data/patches_factory/Pads/Robochoir 2.fxp", start: 11187516, end: 11218841 }, { filename: "/surge-data/patches_factory/Pads/Safety.fxp", start: 11218841, end: 11251975 }, { filename: "/surge-data/patches_factory/Pads/Sawteeth.fxp", start: 11251975, end: 11284415 }, { filename: "/surge-data/patches_factory/Pads/Semiconductor.fxp", start: 11284415, end: 11325699 }, { filename: "/surge-data/patches_factory/Pads/Semihaunt.fxp", start: 11325699, end: 11349392 }, { filename: "/surge-data/patches_factory/Pads/Smooth Dist.fxp", start: 11349392, end: 11384998 }, { filename: "/surge-data/patches_factory/Pads/Sparkly.fxp", start: 11384998, end: 11444440 }, { filename: "/surge-data/patches_factory/Pads/Sprinkly.fxp", start: 11444440, end: 11534806 }, { filename: "/surge-data/patches_factory/Pads/Still.fxp", start: 11534806, end: 11561527 }, { filename: "/surge-data/patches_factory/Pads/Stretch.fxp", start: 11561527, end: 11585589 }, { filename: "/surge-data/patches_factory/Pads/Subtle Comb Strings.fxp", start: 11585589, end: 11610490 }, { filename: "/surge-data/patches_factory/Pads/Sunday.fxp", start: 11610490, end: 11635150 }, { filename: "/surge-data/patches_factory/Pads/Super.fxp", start: 11635150, end: 11660416 }, { filename: "/surge-data/patches_factory/Pads/Synth Choir MW O-Ah.fxp", start: 11660416, end: 11686260 }, { filename: "/surge-data/patches_factory/Pads/Verb Pad.fxp", start: 11686260, end: 11711323 }, { filename: "/surge-data/patches_factory/Pads/Well.fxp", start: 11711323, end: 11751690 }, { filename: "/surge-data/patches_factory/Pads/Winter Warmer.fxp", start: 11751690, end: 11806997 }, { filename: "/surge-data/patches_factory/Pads/Worried.fxp", start: 11806997, end: 11833603 }, { filename: "/surge-data/patches_factory/Pads/Xbox 1.fxp", start: 11833603, end: 11857747 }, { filename: "/surge-data/patches_factory/Pads/Xbox 2.fxp", start: 11857747, end: 11882801 }, { filename: "/surge-data/patches_factory/Pads/Yeti Funeral.fxp", start: 11882801, end: 11911578 }, { filename: "/surge-data/patches_factory/Percussion/Drum One.fxp", start: 11911578, end: 11935575 }, { filename: "/surge-data/patches_factory/Percussion/Kick 909ish.fxp", start: 11935575, end: 11959030 }, { filename: "/surge-data/patches_factory/Percussion/Kick Tech 1.fxp", start: 11959030, end: 11985008 }, { filename: "/surge-data/patches_factory/Percussion/Kick Tech 2.fxp", start: 11985008, end: 12009511 }, { filename: "/surge-data/patches_factory/Percussion/Snare Tight.fxp", start: 12009511, end: 12036404 }, { filename: "/surge-data/patches_factory/Percussion/Synth Tom 1.fxp", start: 12036404, end: 12059709 }, { filename: "/surge-data/patches_factory/Percussion/Synth Tom 2.fxp", start: 12059709, end: 12083936 }, { filename: "/surge-data/patches_factory/Percussion/Synth Tom 3.fxp", start: 12083936, end: 12108165 }, { filename: "/surge-data/patches_factory/Percussion/Verber.fxp", start: 12108165, end: 12132607 }, { filename: "/surge-data/patches_factory/Plucks/80s Gliss.fxp", start: 12132607, end: 12171682 }, { filename: "/surge-data/patches_factory/Plucks/ACME.fxp", start: 12171682, end: 12197611 }, { filename: "/surge-data/patches_factory/Plucks/Agropop.fxp", start: 12197611, end: 12223588 }, { filename: "/surge-data/patches_factory/Plucks/Ambient E-Guitar.fxp", start: 12223588, end: 12248994 }, { filename: "/surge-data/patches_factory/Plucks/Artificial.fxp", start: 12248994, end: 12288807 }, { filename: "/surge-data/patches_factory/Plucks/Asymmetry.fxp", start: 12288807, end: 12313177 }, { filename: "/surge-data/patches_factory/Plucks/Battered Beauty.fxp", start: 12313177, end: 12402509 }, { filename: "/surge-data/patches_factory/Plucks/Bell 1.fxp", start: 12402509, end: 12458606 }, { filename: "/surge-data/patches_factory/Plucks/Bell 2.fxp", start: 12458606, end: 12495131 }, { filename: "/surge-data/patches_factory/Plucks/Belle.fxp", start: 12495131, end: 12519764 }, { filename: "/surge-data/patches_factory/Plucks/Bite.fxp", start: 12519764, end: 12544413 }, { filename: "/surge-data/patches_factory/Plucks/Blekinge.fxp", start: 12544413, end: 12573282 }, { filename: "/surge-data/patches_factory/Plucks/Brut de Bollebygd.fxp", start: 12573282, end: 12634400 }, { filename: "/surge-data/patches_factory/Plucks/CLRKSWRD.fxp", start: 12634400, end: 12658769 }, { filename: "/surge-data/patches_factory/Plucks/Clean.fxp", start: 12658769, end: 12748550 }, { filename: "/surge-data/patches_factory/Plucks/Comb Pluck.fxp", start: 12748550, end: 12772793 }, { filename: "/surge-data/patches_factory/Plucks/Convex.fxp", start: 12772793, end: 12796910 }, { filename: "/surge-data/patches_factory/Plucks/Cuto.fxp", start: 12796910, end: 12883676 }, { filename: "/surge-data/patches_factory/Plucks/Delay Dancer.fxp", start: 12883676, end: 12909439 }, { filename: "/surge-data/patches_factory/Plucks/Delay Pops 1.fxp", start: 12909439, end: 12935147 }, { filename: "/surge-data/patches_factory/Plucks/Delay Pops 2.fxp", start: 12935147, end: 12975492 }, { filename: "/surge-data/patches_factory/Plucks/Delay Pops 3.fxp", start: 12975492, end: 12999300 }, { filename: "/surge-data/patches_factory/Plucks/Delay Pops 4.fxp", start: 12999300, end: 13259936 }, { filename: "/surge-data/patches_factory/Plucks/Delay Pops 5.fxp", start: 13259936, end: 13520574 }, { filename: "/surge-data/patches_factory/Plucks/Diamonds.fxp", start: 13520574, end: 13547093 }, { filename: "/surge-data/patches_factory/Plucks/E-Guitar.fxp", start: 13547093, end: 13583659 }, { filename: "/surge-data/patches_factory/Plucks/East.fxp", start: 13583659, end: 13639230 }, { filename: "/surge-data/patches_factory/Plucks/Enhanced Forest.fxp", start: 13639230, end: 13663652 }, { filename: "/surge-data/patches_factory/Plucks/FM Pluck.fxp", start: 13663652, end: 13688080 }, { filename: "/surge-data/patches_factory/Plucks/FM Poops.fxp", start: 13688080, end: 13711864 }, { filename: "/surge-data/patches_factory/Plucks/Falling Down.fxp", start: 13711864, end: 13736096 }, { filename: "/surge-data/patches_factory/Plucks/Fantasy Bell.fxp", start: 13736096, end: 13776076 }, { filename: "/surge-data/patches_factory/Plucks/Fluortant.fxp", start: 13776076, end: 13816781 }, { filename: "/surge-data/patches_factory/Plucks/Fog.fxp", start: 13816781, end: 13851698 }, { filename: "/surge-data/patches_factory/Plucks/Forever.fxp", start: 13851698, end: 13875416 }, { filename: "/surge-data/patches_factory/Plucks/Freedom Fries.fxp", start: 13875416, end: 13906063 }, { filename: "/surge-data/patches_factory/Plucks/Friendly.fxp", start: 13906063, end: 13931084 }, { filename: "/surge-data/patches_factory/Plucks/Frog.fxp", start: 13931084, end: 13955900 }, { filename: "/surge-data/patches_factory/Plucks/Gliss Pluck Distorted.fxp", start: 13955900, end: 13988266 }, { filename: "/surge-data/patches_factory/Plucks/Gliss Pluck.fxp", start: 13988266, end: 14020899 }, { filename: "/surge-data/patches_factory/Plucks/Good Childhood.fxp", start: 14020899, end: 14044999 }, { filename: "/surge-data/patches_factory/Plucks/Guitar.fxp", start: 14044999, end: 14175635 }, { filename: "/surge-data/patches_factory/Plucks/Half FM.fxp", start: 14175635, end: 14201068 }, { filename: "/surge-data/patches_factory/Plucks/Happy.fxp", start: 14201068, end: 14226127 }, { filename: "/surge-data/patches_factory/Plucks/Harmonics 1.fxp", start: 14226127, end: 14266530 }, { filename: "/surge-data/patches_factory/Plucks/Harmonics 2.fxp", start: 14266530, end: 14306517 }, { filename: "/surge-data/patches_factory/Plucks/Hasselhoff.fxp", start: 14306517, end: 14331846 }, { filename: "/surge-data/patches_factory/Plucks/Hybrid 1.fxp", start: 14331846, end: 14380962 }, { filename: "/surge-data/patches_factory/Plucks/Hybrid 2.fxp", start: 14380962, end: 14539502 }, { filename: "/surge-data/patches_factory/Plucks/Icebreaker.fxp", start: 14539502, end: 14564518 }, { filename: "/surge-data/patches_factory/Plucks/Late Fall.fxp", start: 14564518, end: 14589217 }, { filename: "/surge-data/patches_factory/Plucks/Light 1.fxp", start: 14589217, end: 14618384 }, { filename: "/surge-data/patches_factory/Plucks/Light 2.fxp", start: 14618384, end: 14655494 }, { filename: "/surge-data/patches_factory/Plucks/Lighter.fxp", start: 14655494, end: 14680375 }, { filename: "/surge-data/patches_factory/Plucks/Lil' Exploders.fxp", start: 14680375, end: 14704262 }, { filename: "/surge-data/patches_factory/Plucks/Lo-Fi Pluck.fxp", start: 14704262, end: 14732652 }, { filename: "/surge-data/patches_factory/Plucks/MW Morph.fxp", start: 14732652, end: 14756987 }, { filename: "/surge-data/patches_factory/Plucks/Magic Music Box.fxp", start: 14756987, end: 14785937 }, { filename: "/surge-data/patches_factory/Plucks/Magical Guitar.fxp", start: 14785937, end: 14826773 }, { filename: "/surge-data/patches_factory/Plucks/Man Machine.fxp", start: 14826773, end: 14850822 }, { filename: "/surge-data/patches_factory/Plucks/Messy.fxp", start: 14850822, end: 14874811 }, { filename: "/surge-data/patches_factory/Plucks/Metallic.fxp", start: 14874811, end: 14899193 }, { filename: "/surge-data/patches_factory/Plucks/Mol.fxp", start: 14899193, end: 14923672 }, { filename: "/surge-data/patches_factory/Plucks/Mollusk.fxp", start: 14923672, end: 14948927 }, { filename: "/surge-data/patches_factory/Plucks/Mr. Sparkle.fxp", start: 14948927, end: 14973014 }, { filename: "/surge-data/patches_factory/Plucks/Mystic.fxp", start: 14973014, end: 15005360 }, { filename: "/surge-data/patches_factory/Plucks/Nice Pluck 1.fxp", start: 15005360, end: 15030199 }, { filename: "/surge-data/patches_factory/Plucks/Nice Pluck 2.fxp", start: 15030199, end: 15055239 }, { filename: "/surge-data/patches_factory/Plucks/Nice Pluck 3.fxp", start: 15055239, end: 15111862 }, { filename: "/surge-data/patches_factory/Plucks/Nice Pluck 4.fxp", start: 15111862, end: 15136287 }, { filename: "/surge-data/patches_factory/Plucks/Nice Pluck 5.fxp", start: 15136287, end: 15160652 }, { filename: "/surge-data/patches_factory/Plucks/Nolla.fxp", start: 15160652, end: 15257925 }, { filename: "/surge-data/patches_factory/Plucks/Norrland.fxp", start: 15257925, end: 15282228 }, { filename: "/surge-data/patches_factory/Plucks/Piano Remains 1.fxp", start: 15282228, end: 15340177 }, { filename: "/surge-data/patches_factory/Plucks/Piano Remains 2.fxp", start: 15340177, end: 15398687 }, { filename: "/surge-data/patches_factory/Plucks/Pie.fxp", start: 15398687, end: 15423325 }, { filename: "/surge-data/patches_factory/Plucks/Pinkerton Tinfurter.fxp", start: 15423325, end: 15450269 }, { filename: "/surge-data/patches_factory/Plucks/Pol Pot.fxp", start: 15450269, end: 15479929 }, { filename: "/surge-data/patches_factory/Plucks/Pulsar.fxp", start: 15479929, end: 15562464 }, { filename: "/surge-data/patches_factory/Plucks/Pulsii.fxp", start: 15562464, end: 15586447 }, { filename: "/surge-data/patches_factory/Plucks/Pure Square.fxp", start: 15586447, end: 15610292 }, { filename: "/surge-data/patches_factory/Plucks/Retrofit.fxp", start: 15610292, end: 15634814 }, { filename: "/surge-data/patches_factory/Plucks/Reverend B.fxp", start: 15634814, end: 15659619 }, { filename: "/surge-data/patches_factory/Plucks/Rutherford Menskin MW.fxp", start: 15659619, end: 15685603 }, { filename: "/surge-data/patches_factory/Plucks/Saw Pluck.fxp", start: 15685603, end: 15710656 }, { filename: "/surge-data/patches_factory/Plucks/Scrape Pluck.fxp", start: 15710656, end: 15835873 }, { filename: "/surge-data/patches_factory/Plucks/Sharpness.fxp", start: 15835873, end: 15859824 }, { filename: "/surge-data/patches_factory/Plucks/Simple PW.fxp", start: 15859824, end: 15883222 }, { filename: "/surge-data/patches_factory/Plucks/Simple Waveguide.fxp", start: 15883222, end: 15906442 }, { filename: "/surge-data/patches_factory/Plucks/Sinus Verby Pops.fxp", start: 15906442, end: 15930197 }, { filename: "/surge-data/patches_factory/Plucks/Snap.fxp", start: 15930197, end: 15961747 }, { filename: "/surge-data/patches_factory/Plucks/Soft Space Oboe Pops.fxp", start: 15961747, end: 15985494 }, { filename: "/surge-data/patches_factory/Plucks/Soft Sync Saw.fxp", start: 15985494, end: 16015234 }, { filename: "/surge-data/patches_factory/Plucks/Soift.fxp", start: 16015234, end: 16040087 }, { filename: "/surge-data/patches_factory/Plucks/Spell.fxp", start: 16040087, end: 16073654 }, { filename: "/surge-data/patches_factory/Plucks/Square Blinks.fxp", start: 16073654, end: 16097463 }, { filename: "/surge-data/patches_factory/Plucks/Square Pop.fxp", start: 16097463, end: 16121309 }, { filename: "/surge-data/patches_factory/Plucks/Sync Echo.fxp", start: 16121309, end: 16146112 }, { filename: "/surge-data/patches_factory/Plucks/Sync Pluck.fxp", start: 16146112, end: 16171280 }, { filename: "/surge-data/patches_factory/Plucks/Sync Square Pluck.fxp", start: 16171280, end: 16194929 }, { filename: "/surge-data/patches_factory/Plucks/That Comb Magic.fxp", start: 16194929, end: 16218830 }, { filename: "/surge-data/patches_factory/Plucks/The 1980s.fxp", start: 16218830, end: 16242730 }, { filename: "/surge-data/patches_factory/Plucks/Thingamajob.fxp", start: 16242730, end: 16267855 }, { filename: "/surge-data/patches_factory/Plucks/Tinker.fxp", start: 16267855, end: 16292001 }, { filename: "/surge-data/patches_factory/Plucks/Trancy.fxp", start: 16292001, end: 16316647 }, { filename: "/surge-data/patches_factory/Plucks/Ultra Violet.fxp", start: 16316647, end: 16344858 }, { filename: "/surge-data/patches_factory/Plucks/VHS Soundtrack.fxp", start: 16344858, end: 16369788 }, { filename: "/surge-data/patches_factory/Plucks/Wire MW.fxp", start: 16369788, end: 16393756 }, { filename: "/surge-data/patches_factory/Plucks/Wire.fxp", start: 16393756, end: 16417963 }, { filename: "/surge-data/patches_factory/Plucks/Woody.fxp", start: 16417963, end: 16474790 }, { filename: "/surge-data/patches_factory/Plucks/You Fairy.fxp", start: 16474790, end: 16499071 }, { filename: "/surge-data/patches_factory/Polysynths/1804.fxp", start: 16499071, end: 16523582 }, { filename: "/surge-data/patches_factory/Polysynths/Ahh Polly.fxp", start: 16523582, end: 16548201 }, { filename: "/surge-data/patches_factory/Polysynths/Analyse.fxp", start: 16548201, end: 16588987 }, { filename: "/surge-data/patches_factory/Polysynths/Anthemish 1.fxp", start: 16588987, end: 16614630 }, { filename: "/surge-data/patches_factory/Polysynths/Anthemish 2.fxp", start: 16614630, end: 16639511 }, { filename: "/surge-data/patches_factory/Polysynths/Anthemish 3.fxp", start: 16639511, end: 16663932 }, { filename: "/surge-data/patches_factory/Polysynths/Bolibompa.fxp", start: 16663932, end: 16688294 }, { filename: "/surge-data/patches_factory/Polysynths/Boss.fxp", start: 16688294, end: 16712498 }, { filename: "/surge-data/patches_factory/Polysynths/Call.fxp", start: 16712498, end: 16745434 }, { filename: "/surge-data/patches_factory/Polysynths/Concave.fxp", start: 16745434, end: 16770162 }, { filename: "/surge-data/patches_factory/Polysynths/Dirty Hole.fxp", start: 16770162, end: 16793941 }, { filename: "/surge-data/patches_factory/Polysynths/Disturbing Resonance.fxp", start: 16793941, end: 16818536 }, { filename: "/surge-data/patches_factory/Polysynths/Embarrass.fxp", start: 16818536, end: 16844921 }, { filename: "/surge-data/patches_factory/Polysynths/Eyan.fxp", start: 16844921, end: 16934987 }, { filename: "/surge-data/patches_factory/Polysynths/FM Poly.fxp", start: 16934987, end: 16959442 }, { filename: "/surge-data/patches_factory/Polysynths/Failure.fxp", start: 16959442, end: 16983973 }, { filename: "/surge-data/patches_factory/Polysynths/Fast Poly.fxp", start: 16983973, end: 17007763 }, { filename: "/surge-data/patches_factory/Polysynths/Fat Curtis.fxp", start: 17007763, end: 17032711 }, { filename: "/surge-data/patches_factory/Polysynths/Filter Mod.fxp", start: 17032711, end: 17057444 }, { filename: "/surge-data/patches_factory/Polysynths/Filter Sweep.fxp", start: 17057444, end: 17082395 }, { filename: "/surge-data/patches_factory/Polysynths/Fonk.fxp", start: 17082395, end: 17181747 }, { filename: "/surge-data/patches_factory/Polysynths/Formant Sweep.fxp", start: 17181747, end: 17221639 }, { filename: "/surge-data/patches_factory/Polysynths/Fun With Feedback.fxp", start: 17221639, end: 17244930 }, { filename: "/surge-data/patches_factory/Polysynths/Gentle.fxp", start: 17244930, end: 17281429 }, { filename: "/surge-data/patches_factory/Polysynths/Havoc.fxp", start: 17281429, end: 17305620 }, { filename: "/surge-data/patches_factory/Polysynths/Hombre.fxp", start: 17305620, end: 17338949 }, { filename: "/surge-data/patches_factory/Polysynths/Hugeness.fxp", start: 17338949, end: 17363356 }, { filename: "/surge-data/patches_factory/Polysynths/Instant Coffee PWM.fxp", start: 17363356, end: 17387618 }, { filename: "/surge-data/patches_factory/Polysynths/Japanese Space-ulation Wheel.fxp", start: 17387618, end: 17412990 }, { filename: "/surge-data/patches_factory/Polysynths/Japanese Unison.fxp", start: 17412990, end: 17437374 }, { filename: "/surge-data/patches_factory/Polysynths/Jim.fxp", start: 17437374, end: 17494389 }, { filename: "/surge-data/patches_factory/Polysynths/Juno-60 Strings.fxp", start: 17494389, end: 17526230 }, { filename: "/surge-data/patches_factory/Polysynths/Jupiter-8.fxp", start: 17526230, end: 17551186 }, { filename: "/surge-data/patches_factory/Polysynths/Keep 'em Coming.fxp", start: 17551186, end: 17590750 }, { filename: "/surge-data/patches_factory/Polysynths/Korg Triton.fxp", start: 17590750, end: 18140032 }, { filename: "/surge-data/patches_factory/Polysynths/Larger.fxp", start: 18140032, end: 18163908 }, { filename: "/surge-data/patches_factory/Polysynths/Licht.fxp", start: 18163908, end: 18188458 }, { filename: "/surge-data/patches_factory/Polysynths/MG.fxp", start: 18188458, end: 18213255 }, { filename: "/surge-data/patches_factory/Polysynths/MacLaurin.fxp", start: 18213255, end: 18238221 }, { filename: "/surge-data/patches_factory/Polysynths/Mega Mega.fxp", start: 18238221, end: 18263434 }, { filename: "/surge-data/patches_factory/Polysynths/Megasynth 1.fxp", start: 18263434, end: 18287709 }, { filename: "/surge-data/patches_factory/Polysynths/Megasynth 2.fxp", start: 18287709, end: 18312101 }, { filename: "/surge-data/patches_factory/Polysynths/Megasynth 3.fxp", start: 18312101, end: 18336953 }, { filename: "/surge-data/patches_factory/Polysynths/Megasynth 4.fxp", start: 18336953, end: 18361149 }, { filename: "/surge-data/patches_factory/Polysynths/Melon.fxp", start: 18361149, end: 18385276 }, { filename: "/surge-data/patches_factory/Polysynths/Messy.fxp", start: 18385276, end: 18409048 }, { filename: "/surge-data/patches_factory/Polysynths/Metal Chonk.fxp", start: 18409048, end: 18433377 }, { filename: "/surge-data/patches_factory/Polysynths/Noise Tone.fxp", start: 18433377, end: 18459084 }, { filename: "/surge-data/patches_factory/Polysynths/Notched Saws.fxp", start: 18459084, end: 18484421 }, { filename: "/surge-data/patches_factory/Polysynths/Oberheim Dreams.fxp", start: 18484421, end: 18509030 }, { filename: "/surge-data/patches_factory/Polysynths/Oiro.fxp", start: 18509030, end: 18663807 }, { filename: "/surge-data/patches_factory/Polysynths/Ol' Sampler.fxp", start: 18663807, end: 18721391 }, { filename: "/surge-data/patches_factory/Polysynths/Old Square.fxp", start: 18721391, end: 18746349 }, { filename: "/surge-data/patches_factory/Polysynths/Oldie.fxp", start: 18746349, end: 18770218 }, { filename: "/surge-data/patches_factory/Polysynths/PPG Choir.fxp", start: 18770218, end: 18810250 }, { filename: "/surge-data/patches_factory/Polysynths/PPG Dreams.fxp", start: 18810250, end: 18835203 }, { filename: "/surge-data/patches_factory/Polysynths/PWM Avenger.fxp", start: 18835203, end: 18859590 }, { filename: "/surge-data/patches_factory/Polysynths/Past Tense.fxp", start: 18859590, end: 18887444 }, { filename: "/surge-data/patches_factory/Polysynths/Phasey.fxp", start: 18887444, end: 18922059 }, { filename: "/surge-data/patches_factory/Polysynths/Play Louder.fxp", start: 18922059, end: 18946538 }, { filename: "/surge-data/patches_factory/Polysynths/Ploppy.fxp", start: 18946538, end: 18970499 }, { filename: "/surge-data/patches_factory/Polysynths/Poly Ahhs.fxp", start: 18970499, end: 19010398 }, { filename: "/surge-data/patches_factory/Polysynths/Poly Lala.fxp", start: 19010398, end: 19037219 }, { filename: "/surge-data/patches_factory/Polysynths/Polymoog.fxp", start: 19037219, end: 19062356 }, { filename: "/surge-data/patches_factory/Polysynths/Prophet VS.fxp", start: 19062356, end: 19094200 }, { filename: "/surge-data/patches_factory/Polysynths/Quantization Choice.fxp", start: 19094200, end: 19128042 }, { filename: "/surge-data/patches_factory/Polysynths/Quasi.fxp", start: 19128042, end: 19154389 }, { filename: "/surge-data/patches_factory/Polysynths/Quote.fxp", start: 19154389, end: 19178682 }, { filename: "/surge-data/patches_factory/Polysynths/Ralph.fxp", start: 19178682, end: 19203050 }, { filename: "/surge-data/patches_factory/Polysynths/Reset.fxp", start: 19203050, end: 19226928 }, { filename: "/surge-data/patches_factory/Polysynths/Retrofit.fxp", start: 19226928, end: 19251454 }, { filename: "/surge-data/patches_factory/Polysynths/Retrograde.fxp", start: 19251454, end: 19275577 }, { filename: "/surge-data/patches_factory/Polysynths/Rez.fxp", start: 19275577, end: 19299389 }, { filename: "/surge-data/patches_factory/Polysynths/Ring Sweep.fxp", start: 19299389, end: 19339005 }, { filename: "/surge-data/patches_factory/Polysynths/Ringo.fxp", start: 19339005, end: 19362810 }, { filename: "/surge-data/patches_factory/Polysynths/Ruler.fxp", start: 19362810, end: 19456609 }, { filename: "/surge-data/patches_factory/Polysynths/Rusty.fxp", start: 19456609, end: 19481459 }, { filename: "/surge-data/patches_factory/Polysynths/Separate Ways.fxp", start: 19481459, end: 19506404 }, { filename: "/surge-data/patches_factory/Polysynths/Serious Distortion.fxp", start: 19506404, end: 19543868 }, { filename: "/surge-data/patches_factory/Polysynths/Shenanigans.fxp", start: 19543868, end: 19585878 }, { filename: "/surge-data/patches_factory/Polysynths/Simplistic.fxp", start: 19585878, end: 19609761 }, { filename: "/surge-data/patches_factory/Polysynths/Sine Saw 7.fxp", start: 19609761, end: 19650317 }, { filename: "/surge-data/patches_factory/Polysynths/Sine Saw.fxp", start: 19650317, end: 19690799 }, { filename: "/surge-data/patches_factory/Polysynths/Sizzling Sweep.fxp", start: 19690799, end: 19715327 }, { filename: "/surge-data/patches_factory/Polysynths/Skatteverket.fxp", start: 19715327, end: 19759280 }, { filename: "/surge-data/patches_factory/Polysynths/Slow Poly MW.fxp", start: 19759280, end: 19784083 }, { filename: "/surge-data/patches_factory/Polysynths/Smooth Stabs.fxp", start: 19784083, end: 19809046 }, { filename: "/surge-data/patches_factory/Polysynths/Space FM.fxp", start: 19809046, end: 19832996 }, { filename: "/surge-data/patches_factory/Polysynths/Spacematron.fxp", start: 19832996, end: 19856985 }, { filename: "/surge-data/patches_factory/Polysynths/Spik.fxp", start: 19856985, end: 19881187 }, { filename: "/surge-data/patches_factory/Polysynths/Step Portamento.fxp", start: 19881187, end: 19909552 }, { filename: "/surge-data/patches_factory/Polysynths/Super Jupiter.fxp", start: 19909552, end: 19934498 }, { filename: "/surge-data/patches_factory/Polysynths/Taikonaut.fxp", start: 19934498, end: 19959250 }, { filename: "/surge-data/patches_factory/Polysynths/Tarnce.fxp", start: 19959250, end: 19991663 }, { filename: "/surge-data/patches_factory/Polysynths/Thynchronization.fxp", start: 19991663, end: 20015797 }, { filename: "/surge-data/patches_factory/Polysynths/Uni 1.fxp", start: 20015797, end: 20040200 }, { filename: "/surge-data/patches_factory/Polysynths/Uni 2.fxp", start: 20040200, end: 20064821 }, { filename: "/surge-data/patches_factory/Polysynths/Uni Saw FB.fxp", start: 20064821, end: 20088914 }, { filename: "/surge-data/patches_factory/Polysynths/Vel 2 Cutoff.fxp", start: 20088914, end: 20113056 }, { filename: "/surge-data/patches_factory/Polysynths/Violini Poly.fxp", start: 20113056, end: 20139744 }, { filename: "/surge-data/patches_factory/Polysynths/Waver.fxp", start: 20139744, end: 20179448 }, { filename: "/surge-data/patches_factory/Polysynths/Xpander 1.fxp", start: 20179448, end: 20211892 }, { filename: "/surge-data/patches_factory/Polysynths/Xpander 2.fxp", start: 20211892, end: 20243735 }, { filename: "/surge-data/patches_factory/Polysynths/Zizzly Saw.fxp", start: 20243735, end: 20333397 }, { filename: "/surge-data/patches_factory/Sequences/Acid Seq 1.fxp", start: 20333397, end: 20357769 }, { filename: "/surge-data/patches_factory/Sequences/Acid Seq 2.fxp", start: 20357769, end: 20381736 }, { filename: "/surge-data/patches_factory/Sequences/Acid Seq 3.fxp", start: 20381736, end: 20405766 }, { filename: "/surge-data/patches_factory/Sequences/Barrelish.fxp", start: 20405766, end: 20462625 }, { filename: "/surge-data/patches_factory/Sequences/Bell Seq.fxp", start: 20462625, end: 20545096 }, { filename: "/surge-data/patches_factory/Sequences/Bit Seq.fxp", start: 20545096, end: 20570128 }, { filename: "/surge-data/patches_factory/Sequences/Burial Ground.fxp", start: 20570128, end: 20602795 }, { filename: "/surge-data/patches_factory/Sequences/Calm.fxp", start: 20602795, end: 20634912 }, { filename: "/surge-data/patches_factory/Sequences/Comb Seq.fxp", start: 20634912, end: 20659785 }, { filename: "/surge-data/patches_factory/Sequences/Damn Aliens.fxp", start: 20659785, end: 20684697 }, { filename: "/surge-data/patches_factory/Sequences/Distorted Glassy Seq.fxp", start: 20684697, end: 20709905 }, { filename: "/surge-data/patches_factory/Sequences/Evilish.fxp", start: 20709905, end: 20878071 }, { filename: "/surge-data/patches_factory/Sequences/FB Seq.fxp", start: 20878071, end: 20903054 }, { filename: "/surge-data/patches_factory/Sequences/FM Motion Sweep.fxp", start: 20903054, end: 20927064 }, { filename: "/surge-data/patches_factory/Sequences/FM Seq.fxp", start: 20927064, end: 20959747 }, { filename: "/surge-data/patches_factory/Sequences/Fifth Seq.fxp", start: 20959747, end: 21015072 }, { filename: "/surge-data/patches_factory/Sequences/Filter Buildup.fxp", start: 21015072, end: 21038938 }, { filename: "/surge-data/patches_factory/Sequences/Fold Sseq.fxp", start: 21038938, end: 21062872 }, { filename: "/surge-data/patches_factory/Sequences/Game On 1.fxp", start: 21062872, end: 21086345 }, { filename: "/surge-data/patches_factory/Sequences/Game On 2.fxp", start: 21086345, end: 21110898 }, { filename: "/surge-data/patches_factory/Sequences/Game On 3.fxp", start: 21110898, end: 21135675 }, { filename: "/surge-data/patches_factory/Sequences/Gate Chord.fxp", start: 21135675, end: 21159791 }, { filename: "/surge-data/patches_factory/Sequences/Hovercar Championship.fxp", start: 21159791, end: 21191842 }, { filename: "/surge-data/patches_factory/Sequences/I Want To Get Well.fxp", start: 21191842, end: 21231053 }, { filename: "/surge-data/patches_factory/Sequences/Madness.fxp", start: 21231053, end: 21263181 }, { filename: "/surge-data/patches_factory/Sequences/Multi Seq.fxp", start: 21263181, end: 21288062 }, { filename: "/surge-data/patches_factory/Sequences/Noise Bass.fxp", start: 21288062, end: 21319589 }, { filename: "/surge-data/patches_factory/Sequences/Noise Seq.fxp", start: 21319589, end: 21343472 }, { filename: "/surge-data/patches_factory/Sequences/Octave Arp.fxp", start: 21343472, end: 21367577 }, { filename: "/surge-data/patches_factory/Sequences/One Key Wonder.fxp", start: 21367577, end: 21393935 }, { filename: "/surge-data/patches_factory/Sequences/Phase 1.fxp", start: 21393935, end: 21426332 }, { filename: "/surge-data/patches_factory/Sequences/Phase 2.fxp", start: 21426332, end: 21458586 }, { filename: "/surge-data/patches_factory/Sequences/Retrig Me.fxp", start: 21458586, end: 21486697 }, { filename: "/surge-data/patches_factory/Sequences/Ripping Sequence.fxp", start: 21486697, end: 21518571 }, { filename: "/surge-data/patches_factory/Sequences/S&H Classic.fxp", start: 21518571, end: 21542238 }, { filename: "/surge-data/patches_factory/Sequences/Seq 1234.fxp", start: 21542238, end: 21566934 }, { filename: "/surge-data/patches_factory/Sequences/Sine Sequencer 1.fxp", start: 21566934, end: 21600994 }, { filename: "/surge-data/patches_factory/Sequences/Step Phaser.fxp", start: 21600994, end: 21625739 }, { filename: "/surge-data/patches_factory/Sequences/Sync Accident.fxp", start: 21625739, end: 21649814 }, { filename: "/surge-data/patches_factory/Sequences/Sync Arp.fxp", start: 21649814, end: 21674289 }, { filename: "/surge-data/patches_factory/Sequences/Table Seq.fxp", start: 21674289, end: 21732475 }, { filename: "/surge-data/patches_factory/Sequences/Tyskland.fxp", start: 21732475, end: 21772818 }, { filename: "/surge-data/patches_factory/Sequences/Wabbit MW.fxp", start: 21772818, end: 21804190 }, { filename: "/surge-data/patches_factory/Sequences/Wavesequence 01.fxp", start: 21804190, end: 21844265 }, { filename: "/surge-data/patches_factory/Sequences/When Good Combs Go Bad.fxp", start: 21844265, end: 21868832 }, { filename: "/surge-data/patches_factory/Splits/Bass+Drums.fxp", start: 21868832, end: 21901320 }, { filename: "/surge-data/patches_factory/Splits/Future Split.fxp", start: 21901320, end: 21933200 }, { filename: "/surge-data/patches_factory/Splits/Game On 4 MW Split.fxp", start: 21933200, end: 21958929 }, { filename: "/surge-data/patches_factory/Splits/Sine Sequencer 2.fxp", start: 21958929, end: 22057704 }, { filename: "/surge-data/patches_factory/Splits/Split Personality.fxp", start: 22057704, end: 22092442 }, { filename: "/surge-data/patches_factory/Templates/Audio In Left Osc 1 + Right Osc 2.fxp", start: 22092442, end: 22122670 }, { filename: "/surge-data/patches_factory/Templates/Audio In Left Scene A + Right Scene B.fxp", start: 22122670, end: 22152881 }, { filename: "/surge-data/patches_factory/Templates/Audio In Mono Osc 1.fxp", start: 22152881, end: 22183074 }, { filename: "/surge-data/patches_factory/Templates/Audio In Stereo Osc 1.fxp", start: 22183074, end: 22213267 }, { filename: "/surge-data/patches_factory/Templates/Init Duophonic.fxp", start: 22213267, end: 22248362 }, { filename: "/surge-data/patches_factory/Templates/Init Env Per Osc.fxp", start: 22248362, end: 22280549 }, { filename: "/surge-data/patches_factory/Templates/Init Experimental.fxp", start: 22280549, end: 22443795 }, { filename: "/surge-data/patches_factory/Templates/Init FM2.fxp", start: 22443795, end: 22475246 }, { filename: "/surge-data/patches_factory/Templates/Init Karplus-Strong.fxp", start: 22475246, end: 22505613 }, { filename: "/surge-data/patches_factory/Templates/Init Modern.fxp", start: 22505613, end: 22537055 }, { filename: "/surge-data/patches_factory/Templates/Init Paraphonic.fxp", start: 22537055, end: 22568835 }, { filename: "/surge-data/patches_factory/Templates/Init Saw.fxp", start: 22568835, end: 22600178 }, { filename: "/surge-data/patches_factory/Templates/Init Sine.fxp", start: 22600178, end: 22631716 }, { filename: "/surge-data/patches_factory/Templates/Init Square.fxp", start: 22631716, end: 22663140 }, { filename: "/surge-data/patches_factory/Templates/Init Wavetable.fxp", start: 22663140, end: 23088731 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/01 A Simple Formula.fxp", start: 23088731, end: 23124006 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/02 Interacting With LFO Parameters.fxp", start: 23124006, end: 23158336 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/03 The Init Function And State.fxp", start: 23158336, end: 23193648 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/04 Vector Valued Formulae.fxp", start: 23193648, end: 23229450 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/05 The Envelope And Its Parameters.fxp", start: 23229450, end: 23264618 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/06 Macros And Voice Parameters.fxp", start: 23264618, end: 23298188 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/07 The Prelude.fxp", start: 23298188, end: 23332922 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/08 Quis Modulatiet Ipsos Modulates.fxp", start: 23332922, end: 23368392 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/09 Example - Crossfading Oscillators.fxp", start: 23368392, end: 23405206 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/10 Example - Both Time And Space.fxp", start: 23405206, end: 23445189 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/11 Example - Reich - Piano Phase.fxp", start: 23445189, end: 23480641 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/12 A Slew Limiter.fxp", start: 23480641, end: 23514482 }, { filename: "/surge-data/patches_factory/Tutorials/Formula Modulator/13 Duophony.fxp", start: 23514482, end: 23651285 }, { filename: "/surge-data/patches_factory/Vocoder/Noise.fxp", start: 23651285, end: 23683616 }, { filename: "/surge-data/patches_factory/Vocoder/Pop.fxp", start: 23683616, end: 23708563 }, { filename: "/surge-data/patches_factory/Vocoder/Solo.fxp", start: 23708563, end: 23740893 }, { filename: "/surge-data/patches_factory/Winds/Clarinet.fxp", start: 23740893, end: 23764896 }, { filename: "/surge-data/patches_factory/Winds/Cyber Flute.fxp", start: 23764896, end: 23796504 }, { filename: "/surge-data/patches_factory/Winds/Dreamy Flute.fxp", start: 23796504, end: 23836470 }, { filename: "/surge-data/patches_factory/Winds/Fake Ethno.fxp", start: 23836470, end: 23867497 }, { filename: "/surge-data/patches_factory/Winds/Flute 1.fxp", start: 23867497, end: 23893677 }, { filename: "/surge-data/patches_factory/Winds/Flute 2.fxp", start: 23893677, end: 23926652 }, { filename: "/surge-data/patches_factory/Winds/Low.fxp", start: 23926652, end: 23966568 }, { filename: "/surge-data/patches_factory/Winds/Tragic Winds.fxp", start: 23966568, end: 23991087 }, { filename: "/surge-data/wavetables/Basic/Sine HQ.wav", start: 23991087, end: 24056775 }, { filename: "/surge-data/wavetables/Basic/Sine Octaves HQ.wav", start: 24056775, end: 24081503 }, { filename: "/surge-data/wavetables/Basic/Sine Octaves.wt", start: 24081503, end: 24083051 }, { filename: "/surge-data/wavetables/Basic/Sine To Sawtooth HQ.wav", start: 24083051, end: 25131779 }, { filename: "/surge-data/wavetables/Basic/Sine To Sawtooth.wt", start: 25131779, end: 25147919 }, { filename: "/surge-data/wavetables/Basic/Sine To Square HQ.wav", start: 25147919, end: 25672359 }, { filename: "/surge-data/wavetables/Basic/Sine To Square.wt", start: 25672359, end: 25680307 }, { filename: "/surge-data/wavetables/Basic/Sine.wt", start: 25680307, end: 25682367 }, { filename: "/surge-data/wavetables/Basic/Tri-Saw HQ.wav", start: 25682367, end: 26731095 }, { filename: "/surge-data/wavetables/Basic/Tri-Saw.wt", start: 26731095, end: 26739299 }, { filename: "/surge-data/wavetables/Basic/Triangle HQ.wav", start: 26739299, end: 26747643 }, { filename: "/surge-data/wavetables/Basic/Triangle NES.wav", start: 26747643, end: 26747767 }, { filename: "/surge-data/wavetables/Basic/Triangle.wt", start: 26747767, end: 26780547 }, { filename: "/surge-data/wavetables/Generated/Circle.wt", start: 26780547, end: 26813327 }, { filename: "/surge-data/wavetables/Generated/Cosine Inverse Power.wt", start: 26813327, end: 26821531 }, { filename: "/surge-data/wavetables/Generated/Cosine Octaves.wt", start: 26821531, end: 26823335 }, { filename: "/surge-data/wavetables/Generated/Cosine.wt", start: 26823335, end: 26839731 }, { filename: "/surge-data/wavetables/Generated/Emphasis.wt", start: 26839731, end: 26970815 }, { filename: "/surge-data/wavetables/Generated/Flangy.wt", start: 26970815, end: 26987211 }, { filename: "/surge-data/wavetables/Generated/Formants.wt", start: 26987211, end: 26995415 }, { filename: "/surge-data/wavetables/Generated/Impulse.wt", start: 26995415, end: 26997475 }, { filename: "/surge-data/wavetables/Generated/Multi Bandpass Sweep.wt", start: 26997475, end: 27013871 }, { filename: "/surge-data/wavetables/Generated/Noise.wt", start: 27013871, end: 27015931 }, { filename: "/surge-data/wavetables/Generated/PM Comp.wt", start: 27015931, end: 27024135 }, { filename: "/surge-data/wavetables/Generated/PM Freq.wt", start: 27024135, end: 27032339 }, { filename: "/surge-data/wavetables/Generated/PM16x.wt", start: 27032339, end: 27040543 }, { filename: "/surge-data/wavetables/Generated/PWM.wt", start: 27040543, end: 27056939 }, { filename: "/surge-data/wavetables/Generated/Phasey 1.wt", start: 27056939, end: 27089719 }, { filename: "/surge-data/wavetables/Generated/Phasey 2.wt", start: 27089719, end: 27155267 }, { filename: "/surge-data/wavetables/Generated/Primes.wt", start: 27155267, end: 27220815 }, { filename: "/surge-data/wavetables/Generated/Pulse Synced 25%.wt", start: 27220815, end: 27253595 }, { filename: "/surge-data/wavetables/Generated/Pulse Synced 50%.wt", start: 27253595, end: 27286375 }, { filename: "/surge-data/wavetables/Generated/Pulse Windowed.wt", start: 27286375, end: 27288435 }, { filename: "/surge-data/wavetables/Generated/Ripple.wt", start: 27288435, end: 27353983 }, { filename: "/surge-data/wavetables/Generated/Saw ATC.wav", start: 27353983, end: 27366457 }, { filename: "/surge-data/wavetables/Generated/Saw Asymmetric.wt", start: 27366457, end: 27399237 }, { filename: "/surge-data/wavetables/Generated/Saw CS-80.wt", start: 27399237, end: 27402833 }, { filename: "/surge-data/wavetables/Generated/Saw Detuned.wt", start: 27402833, end: 27411037 }, { filename: "/surge-data/wavetables/Generated/Saw Havoc.wt", start: 27411037, end: 27427433 }, { filename: "/surge-data/wavetables/Generated/Saw Primary.wt", start: 27427433, end: 27492981 }, { filename: "/surge-data/wavetables/Generated/Saw Sync.wt", start: 27492981, end: 27509377 }, { filename: "/surge-data/wavetables/Generated/Sawtooth Reso.wt", start: 27509377, end: 27574925 }, { filename: "/surge-data/wavetables/Generated/Sawtooth Window.wt", start: 27574925, end: 27579033 }, { filename: "/surge-data/wavetables/Generated/Several Formants.wt", start: 27579033, end: 27586981 }, { filename: "/surge-data/wavetables/Generated/Sine FB.wt", start: 27586981, end: 27595185 }, { filename: "/surge-data/wavetables/Generated/Sine FM 2x HQ.wt", start: 27595185, end: 27611581 }, { filename: "/surge-data/wavetables/Generated/Sine FM 2x.wt", start: 27611581, end: 27613641 }, { filename: "/surge-data/wavetables/Generated/Sine FM 3x HQ.wt", start: 27613641, end: 27630037 }, { filename: "/surge-data/wavetables/Generated/Sine FM 3x.wt", start: 27630037, end: 27632097 }, { filename: "/surge-data/wavetables/Generated/Sine Half HQ.wt", start: 27632097, end: 27648493 }, { filename: "/surge-data/wavetables/Generated/Sine Half.wt", start: 27648493, end: 27650553 }, { filename: "/surge-data/wavetables/Generated/Sine Inverse Power HQ.wt", start: 27650553, end: 27683333 }, { filename: "/surge-data/wavetables/Generated/Sine Inverse Power.wt", start: 27683333, end: 27691537 }, { filename: "/surge-data/wavetables/Generated/Sine One Harmonic.wt", start: 27691537, end: 27699741 }, { filename: "/surge-data/wavetables/Generated/Sine PD HQ.wt", start: 27699741, end: 27732521 }, { filename: "/surge-data/wavetables/Generated/Sine PD.wt", start: 27732521, end: 27736629 }, { filename: "/surge-data/wavetables/Generated/Sine Power HQ.wt", start: 27736629, end: 27753025 }, { filename: "/surge-data/wavetables/Generated/Sine Power.wt", start: 27753025, end: 27755085 }, { filename: "/surge-data/wavetables/Generated/Sine Quantitized 1.wt", start: 27755085, end: 27763289 }, { filename: "/surge-data/wavetables/Generated/Sine Quantitized 2.wt", start: 27763289, end: 27765349 }, { filename: "/surge-data/wavetables/Generated/Sine Quantitized 3.wt", start: 27765349, end: 27767409 }, { filename: "/surge-data/wavetables/Generated/Sine Sync Windowed.wt", start: 27767409, end: 27771517 }, { filename: "/surge-data/wavetables/Generated/Sine Two Harmonics.wt", start: 27771517, end: 27775625 }, { filename: "/surge-data/wavetables/Generated/Sine Windowed FM.wt", start: 27775625, end: 27841173 }, { filename: "/surge-data/wavetables/Generated/Sine Windowed HQ.wt", start: 27841173, end: 27857569 }, { filename: "/surge-data/wavetables/Generated/Sine Windowed Octaves.wt", start: 27857569, end: 27876013 }, { filename: "/surge-data/wavetables/Generated/Sine Windowed Primes.wt", start: 27876013, end: 27908793 }, { filename: "/surge-data/wavetables/Generated/Sine Windowed.wt", start: 27908793, end: 27910853 }, { filename: "/surge-data/wavetables/Generated/Square ATC.wav", start: 27910853, end: 27917183 }, { filename: "/surge-data/wavetables/Generated/Square Windowed HQ.wt", start: 27917183, end: 27933579 }, { filename: "/surge-data/wavetables/Generated/Square Windowed.wt", start: 27933579, end: 27935639 }, { filename: "/surge-data/wavetables/Generated/Sweepy.wt", start: 27935639, end: 28001187 }, { filename: "/surge-data/wavetables/Generated/Triangle Primary.wt", start: 28001187, end: 28066735 }, { filename: "/surge-data/wavetables/Generated/Triangle Sine Shape.wt", start: 28066735, end: 28132283 }, { filename: "/surge-data/wavetables/Oneshot/Blip 1.wt", start: 28132283, end: 28197831 }, { filename: "/surge-data/wavetables/Oneshot/Blip 2.wt", start: 28197831, end: 28263379 }, { filename: "/surge-data/wavetables/Oneshot/Blip 3.wt", start: 28263379, end: 28328927 }, { filename: "/surge-data/wavetables/Oneshot/Pulse.wt", start: 28328927, end: 28333035 }, { filename: "/surge-data/wavetables/Rhythmic/Bata.wt", start: 28333035, end: 28335095 }, { filename: "/surge-data/wavetables/Rhythmic/Bells.wt", start: 28335095, end: 28393475 }, { filename: "/surge-data/wavetables/Rhythmic/Bloop.wt", start: 28393475, end: 28452111 }, { filename: "/surge-data/wavetables/Rhythmic/Computer 1.wt", start: 28452111, end: 28517659 }, { filename: "/surge-data/wavetables/Rhythmic/Computer 2.wt", start: 28517659, end: 28583207 }, { filename: "/surge-data/wavetables/Rhythmic/Computer 3.wt", start: 28583207, end: 28648755 }, { filename: "/surge-data/wavetables/Rhythmic/Drumbeat 1.wt", start: 28648755, end: 28665663 }, { filename: "/surge-data/wavetables/Rhythmic/Drumbeat 2.wt", start: 28665663, end: 28682571 }, { filename: "/surge-data/wavetables/Rhythmic/Laser.wt", start: 28682571, end: 28688727 }, { filename: "/surge-data/wavetables/Rhythmic/Rim.wt", start: 28688727, end: 28696931 }, { filename: "/surge-data/wavetables/Rhythmic/Scrape.wt", start: 28696931, end: 28713327 }, { filename: "/surge-data/wavetables/Rhythmic/Sparkly 1.wt", start: 28713327, end: 28746107 }, { filename: "/surge-data/wavetables/Rhythmic/Sparkly 2.wt", start: 28746107, end: 28811655 }, { filename: "/surge-data/wavetables/Rhythmic/Sparkly 3.wt", start: 28811655, end: 28877203 }, { filename: "/surge-data/wavetables/Rhythmic/Sprinkles 1.wt", start: 28877203, end: 28942751 }, { filename: "/surge-data/wavetables/Rhythmic/Sprinkles 2.wt", start: 28942751, end: 29008299 }, { filename: "/surge-data/wavetables/Rhythmic/Wool Bow.wt", start: 29008299, end: 29012407 }, { filename: "/surge-data/wavetables/Sampled/Banjo 1.wt", start: 29012407, end: 29016259 }, { filename: "/surge-data/wavetables/Sampled/Banjo 2.wt", start: 29016259, end: 29020367 }, { filename: "/surge-data/wavetables/Sampled/Cello.wt", start: 29020367, end: 29031899 }, { filename: "/surge-data/wavetables/Sampled/Choir Formant.wt", start: 29031899, end: 29056743 }, { filename: "/surge-data/wavetables/Sampled/Cluster.wt", start: 29056743, end: 29107699 }, { filename: "/surge-data/wavetables/Sampled/Digi Organ 1.wt", start: 29107699, end: 29108095 }, { filename: "/surge-data/wavetables/Sampled/Digi Organ 2.wt", start: 29108095, end: 29112203 }, { filename: "/surge-data/wavetables/Sampled/Glissy.wt", start: 29112203, end: 29177751 }, { filename: "/surge-data/wavetables/Sampled/Guitar Acoustic 1.wt", start: 29177751, end: 29185955 }, { filename: "/surge-data/wavetables/Sampled/Guitar Acoustic 2.wt", start: 29185955, end: 29189551 }, { filename: "/surge-data/wavetables/Sampled/Guitar Electric 1.wt", start: 29189551, end: 29201851 }, { filename: "/surge-data/wavetables/Sampled/Guitar Electric 2.wt", start: 29201851, end: 29209031 }, { filename: "/surge-data/wavetables/Sampled/Guitar High.wt", start: 29209031, end: 29277395 }, { filename: "/surge-data/wavetables/Sampled/Guitar Mid.wt", start: 29277395, end: 29383903 }, { filename: "/surge-data/wavetables/Sampled/Guitar Steel.wt", start: 29383903, end: 29388011 }, { filename: "/surge-data/wavetables/Sampled/Guitar.wt", start: 29388011, end: 29391351 }, { filename: "/surge-data/wavetables/Sampled/Harp 1.wt", start: 29391351, end: 29395459 }, { filename: "/surge-data/wavetables/Sampled/Harp 2.wt", start: 29395459, end: 29398543 }, { filename: "/surge-data/wavetables/Sampled/Harpsi.wav", start: 29398543, end: 29403775 }, { filename: "/surge-data/wavetables/Sampled/Koto 1.wt", start: 29403775, end: 29407883 }, { filename: "/surge-data/wavetables/Sampled/Koto 2.wt", start: 29407883, end: 29410455 }, { filename: "/surge-data/wavetables/Sampled/Koto 3.wt", start: 29410455, end: 29412643 }, { filename: "/surge-data/wavetables/Sampled/Mallets 1.wt", start: 29412643, end: 29418799 }, { filename: "/surge-data/wavetables/Sampled/Mallets 2.wt", start: 29418799, end: 29423931 }, { filename: "/surge-data/wavetables/Sampled/Mod Perc.wt", start: 29423931, end: 29428551 }, { filename: "/surge-data/wavetables/Sampled/Music Box 1.wt", start: 29428551, end: 29432659 }, { filename: "/surge-data/wavetables/Sampled/Music Box 2.wt", start: 29432659, end: 29440863 }, { filename: "/surge-data/wavetables/Sampled/Mystic.wt", start: 29440863, end: 29447275 }, { filename: "/surge-data/wavetables/Sampled/New Bell.wt", start: 29447275, end: 29450615 }, { filename: "/surge-data/wavetables/Sampled/Piano 1.wt", start: 29450615, end: 29458819 }, { filename: "/surge-data/wavetables/Sampled/Piano 2.wt", start: 29458819, end: 29466511 }, { filename: "/surge-data/wavetables/Sampled/Piano Dark.wt", start: 29466511, end: 29491099 }, { filename: "/surge-data/wavetables/Sampled/Piano Low.wt", start: 29491099, end: 29542311 }, { filename: "/surge-data/wavetables/Sampled/Pizz 1.wt", start: 29542311, end: 29550515 }, { filename: "/surge-data/wavetables/Sampled/Pizz 2.wt", start: 29550515, end: 29561023 }, { filename: "/surge-data/wavetables/Sampled/Vocal Ah 1.wt", start: 29561023, end: 29563085 }, { filename: "/surge-data/wavetables/Sampled/Vocal Ah 2.wt", start: 29563085, end: 29565145 }, { filename: "/surge-data/wavetables/Sampled/Vocal Choir 1.wt", start: 29565145, end: 29569381 }, { filename: "/surge-data/wavetables/Sampled/Vocal Choir 2.wt", start: 29569381, end: 29620337 }, { filename: "/surge-data/wavetables/Sampled/Vocal O Formant 1.wt", start: 29620337, end: 29627773 }, { filename: "/surge-data/wavetables/Sampled/Vocal O Formant 2.wt", start: 29627773, end: 29640329 }, { filename: "/surge-data/wavetables/Sampled/Vocal O.wt", start: 29640329, end: 29642389 }, { filename: "/surge-data/wavetables/Sampled/Wonky.wt", start: 29642389, end: 29662113 }, { filename: "/surge-data/wavetables/Scripted/Additive/Hard Sync Saw HQ.wtscript", start: 29662113, end: 29663432 }, { filename: "/surge-data/wavetables/Scripted/Additive/Hard Sync Saw.wtscript", start: 29663432, end: 29664747 }, { filename: "/surge-data/wavetables/Scripted/Additive/Sine to Saw.wtscript", start: 29664747, end: 29665410 }, { filename: "/surge-data/wavetables/Scripted/Additive/Sine to Square.wtscript", start: 29665410, end: 29666197 }, { filename: "/surge-data/wavetables/Scripted/Additive/Sine to Triangle.wtscript", start: 29666197, end: 29667031 }, { filename: "/surge-data/wavetables/Scripted/Additive/Square PWM HQ.wtscript", start: 29667031, end: 29668170 }, { filename: "/surge-data/wavetables/Scripted/Additive/Square PWM.wtscript", start: 29668170, end: 29669305 }, { filename: "/surge-data/wavetables/Scripted/Additive/Square to Saw HQ.wtscript", start: 29669305, end: 29670580 }, { filename: "/surge-data/wavetables/Scripted/Additive/Square to Saw.wtscript", start: 29670580, end: 29671851 }, { filename: "/surge-data/wavetables/Scripted/Additive/Triangle to Saw HQ.wtscript", start: 29671851, end: 29673158 }, { filename: "/surge-data/wavetables/Scripted/Additive/Triangle to Saw.wtscript", start: 29673158, end: 29674461 }, { filename: "/surge-data/wavetables/Scripted/Additive/Triangle to Square HQ.wtscript", start: 29674461, end: 29675832 }, { filename: "/surge-data/wavetables/Scripted/Additive/Triangle to Square.wtscript", start: 29675832, end: 29677199 }, { filename: "/surge-data/wavetables/WT fileformat.txt", start: 29677199, end: 29678170 }, { filename: "/surge-data/wavetables/Waldorf/B3Waves.wt", start: 29678170, end: 29693542 }, { filename: "/surge-data/wavetables/Waldorf/BELLTR.wt", start: 29693542, end: 29708914 }, { filename: "/surge-data/wavetables/Waldorf/BELTREE2.wt", start: 29708914, end: 29724286 }, { filename: "/surge-data/wavetables/Waldorf/Beat.wt", start: 29724286, end: 29739658 }, { filename: "/surge-data/wavetables/Waldorf/CARDBORD.wt", start: 29739658, end: 29755798 }, { filename: "/surge-data/wavetables/Waldorf/CELLIH1.wt", start: 29755798, end: 29772194 }, { filename: "/surge-data/wavetables/Waldorf/CELLIPG.wt", start: 29772194, end: 29788078 }, { filename: "/surge-data/wavetables/Waldorf/CELO.wt", start: 29788078, end: 29803450 }, { filename: "/surge-data/wavetables/Waldorf/Chaosweep.wt", start: 29803450, end: 29818822 }, { filename: "/surge-data/wavetables/Waldorf/Chorus 2.wt", start: 29818822, end: 29834194 }, { filename: "/surge-data/wavetables/Waldorf/DIGDU.wt", start: 29834194, end: 29849566 }, { filename: "/surge-data/wavetables/Waldorf/DRAIN.wt", start: 29849566, end: 29864938 }, { filename: "/surge-data/wavetables/Waldorf/DXBASS.wt", start: 29864938, end: 29881078 }, { filename: "/surge-data/wavetables/Waldorf/Diff. MKs.wt", start: 29881078, end: 29897474 }, { filename: "/surge-data/wavetables/Waldorf/ELECTRIC.wt", start: 29897474, end: 29912846 }, { filename: "/surge-data/wavetables/Waldorf/FMBell WM.wt", start: 29912846, end: 29928218 }, { filename: "/surge-data/wavetables/Waldorf/FMGlock.wt", start: 29928218, end: 29943590 }, { filename: "/surge-data/wavetables/Waldorf/FMP.wt", start: 29943590, end: 29958962 }, { filename: "/surge-data/wavetables/Waldorf/FMT Pulse.wt", start: 29958962, end: 29974334 }, { filename: "/surge-data/wavetables/Waldorf/FORMsaw2.wt", start: 29974334, end: 29989706 }, { filename: "/surge-data/wavetables/Waldorf/Fmt Saw 3.wt", start: 29989706, end: 30005078 }, { filename: "/surge-data/wavetables/Waldorf/Hype    P.wt", start: 30005078, end: 30021218 }, { filename: "/surge-data/wavetables/Waldorf/JSMITH.wt", start: 30021218, end: 30037358 }, { filename: "/surge-data/wavetables/Waldorf/Jamming.wt", start: 30037358, end: 30052730 }, { filename: "/surge-data/wavetables/Waldorf/KlingKlan.wt", start: 30052730, end: 30068102 }, { filename: "/surge-data/wavetables/Waldorf/MW E-Pian.wt", start: 30068102, end: 30083474 }, { filename: "/surge-data/wavetables/Waldorf/Male AhPG.wt", start: 30083474, end: 30098846 }, { filename: "/surge-data/wavetables/Waldorf/Ord. FM.wt", start: 30098846, end: 30114218 }, { filename: "/surge-data/wavetables/Waldorf/Organs.wt", start: 30114218, end: 30129590 }, { filename: "/surge-data/wavetables/Waldorf/PrfctPWM.wt", start: 30129590, end: 30144962 }, { filename: "/surge-data/wavetables/Waldorf/RACHEL.wt", start: 30144962, end: 30160334 }, { filename: "/surge-data/wavetables/Waldorf/SLAPE2.wt", start: 30160334, end: 30176474 }, { filename: "/surge-data/wavetables/Waldorf/STRHMX.wt", start: 30176474, end: 30192614 }, { filename: "/surge-data/wavetables/Waldorf/Saw Arp.wt", start: 30192614, end: 30207986 }, { filename: "/surge-data/wavetables/Waldorf/SawOctave.wt", start: 30207986, end: 30223358 }, { filename: "/surge-data/wavetables/Waldorf/SoftSync.wt", start: 30223358, end: 30238730 }, { filename: "/surge-data/wavetables/Waldorf/SomeOrgan.wt", start: 30238730, end: 30255126 }, { filename: "/surge-data/wavetables/Waldorf/StringHit.wt", start: 30255126, end: 30270498 }, { filename: "/surge-data/wavetables/Waldorf/TS.wt", start: 30270498, end: 30285870 }, { filename: "/surge-data/wavetables/Waldorf/TSITAR3.wt", start: 30285870, end: 30302266 }, { filename: "/surge-data/wavetables/Waldorf/Tubular.wt", start: 30302266, end: 30317638 }, { filename: "/surge-data/wavetables/Waldorf/VeryHi WM.wt", start: 30317638, end: 30333010 }, { filename: "/surge-data/wavetables/Waldorf/ViceVersa.wt", start: 30333010, end: 30348382 }, { filename: "/surge-data/wavetables/Waldorf/WATER4.wt", start: 30348382, end: 30363754 }, { filename: "/surge-data/wavetables/Waldorf/WETFONE.wt", start: 30363754, end: 30379894 }, { filename: "/surge-data/wavetables/Waldorf/microwave1.wt", start: 30379894, end: 30395522 }, { filename: "/surge-data/wavetables/Waldorf/microwave4.wt", start: 30395522, end: 30411150 }, { filename: "/surge-data/wavetables/Waldorf/mw1.wt", start: 30411150, end: 30426522 }, { filename: "/surge-data/wavetables/Waldorf/sine swee.wt", start: 30426522, end: 30442150 }, { filename: "/surge-data/wavetables/Waldorf/vs1.wt", start: 30442150, end: 30457778 }, { filename: "/surge-data/wavetables/Waldorf/vs2.wt", start: 30457778, end: 30473406 }], remote_package_size: 30473406 });
  })();
  if (typeof ENVIRONMENT_IS_WASM_WORKER != "undefined" && ENVIRONMENT_IS_WASM_WORKER || typeof ENVIRONMENT_IS_PTHREAD != "undefined" && ENVIRONMENT_IS_PTHREAD || typeof ENVIRONMENT_IS_AUDIO_WORKLET != "undefined" && ENVIRONMENT_IS_AUDIO_WORKLET) Module["preRun"] = [];
  var necessaryPreJSTasks = Module["preRun"].slice();
  if (!Module["preRun"]) throw "Module.preRun should exist because file support used it; did a pre-js delete it?";
  necessaryPreJSTasks.forEach(function(task) {
    if (Module["preRun"].indexOf(task) < 0) throw "All preRun tasks that exist before user pre-js code should remain after; did you replace Module or modify Module.preRun?";
  });
  var arguments_ = [];
  var thisProgram = "./this.program";
  var quit_ = function quit_2(status, toThrow) {
    throw toThrow;
  };
  var _scriptName = import_meta.url;
  var scriptDirectory = "";
  function locateFile(path) {
    if (Module["locateFile"]) {
      return Module["locateFile"](path, scriptDirectory);
    }
    return scriptDirectory + path;
  }
  var readAsync, readBinary;
  if (ENVIRONMENT_IS_SHELL) {
  } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
    try {
      scriptDirectory = new URL(".", _scriptName).href;
    } catch (_unused) {
    }
    if (!(globalThis.window || globalThis.WorkerGlobalScope)) throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
    {
      if (ENVIRONMENT_IS_WORKER) {
        readBinary = function readBinary2(url) {
          var xhr = new XMLHttpRequest();
          xhr.open("GET", url, false);
          xhr.responseType = "arraybuffer";
          xhr.send(null);
          return new Uint8Array(xhr.response);
        };
      }
      readAsync = (function() {
        var _ref = _asyncToGenerator(_regenerator().m(function _callee5(url) {
          var response;
          return _regenerator().w(function(_context5) {
            while (1) switch (_context5.n) {
              case 0:
                assert(!isFileURI(url), "readAsync does not work with file:// URLs");
                _context5.n = 1;
                return fetch(url, { credentials: "same-origin" });
              case 1:
                response = _context5.v;
                if (!response.ok) {
                  _context5.n = 2;
                  break;
                }
                return _context5.a(2, response.arrayBuffer());
              case 2:
                throw new Error(response.status + " : " + response.url);
              case 3:
                return _context5.a(2);
            }
          }, _callee5);
        }));
        return function readAsync2(_x6) {
          return _ref.apply(this, arguments);
        };
      })();
    }
  } else {
    throw new Error("environment detection error");
  }
  var out = console.log.bind(console);
  var err = console.error.bind(console);
  assert(!ENVIRONMENT_IS_NODE, "node environment detected but not enabled at build time.  Add `node` to `-sENVIRONMENT` to enable.");
  assert(!ENVIRONMENT_IS_SHELL, "shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");
  var wasmBinary;
  if (!globalThis.WebAssembly) {
    err("no native wasm support detected");
  }
  var ABORT = false;
  var EXITSTATUS;
  function assert(condition, text) {
    if (!condition) {
      abort("Assertion failed" + (text ? ": " + text : ""));
    }
  }
  var isFileURI = function isFileURI2(filename) {
    return filename.startsWith("file://");
  };
  function writeStackCookie() {
    var max = _emscripten_stack_get_end();
    assert((max & 3) == 0);
    if (max == 0) {
      max += 4;
    }
    HEAPU32[max >> 2] = 34821223;
    checkInt32(34821223);
    HEAPU32[max + 4 >> 2] = 2310721022;
    checkInt32(2310721022);
    HEAPU32[0 >> 2] = 1668509029;
    checkInt32(1668509029);
  }
  function checkStackCookie() {
    if (ABORT) return;
    var max = _emscripten_stack_get_end();
    if (max == 0) {
      max += 4;
    }
    var cookie1 = HEAPU32[max >> 2];
    var cookie2 = HEAPU32[max + 4 >> 2];
    if (cookie1 != 34821223 || cookie2 != 2310721022) {
      abort("Stack overflow! Stack cookie has been overwritten at ".concat(ptrToString(max), ", expected hex dwords 0x89BACDFE and 0x2135467, but received ").concat(ptrToString(cookie2), " ").concat(ptrToString(cookie1)));
    }
    if (HEAPU32[0 >> 2] != 1668509029) {
      abort("Runtime error: The application has corrupted its heap memory area (address zero)!");
    }
  }
  var EmscriptenEH = (function(_Error) {
    "use strict";
    function EmscriptenEH2() {
      _classCallCheck(this, EmscriptenEH2);
      return _callSuper(this, EmscriptenEH2, arguments);
    }
    _inherits(EmscriptenEH2, _Error);
    return _createClass(EmscriptenEH2);
  })(_wrapNativeSuper(Error));
  var EmscriptenSjLj = (function(_EmscriptenEH) {
    "use strict";
    function EmscriptenSjLj2() {
      _classCallCheck(this, EmscriptenSjLj2);
      return _callSuper(this, EmscriptenSjLj2, arguments);
    }
    _inherits(EmscriptenSjLj2, _EmscriptenEH);
    return _createClass(EmscriptenSjLj2);
  })(EmscriptenEH);
  var CppException = (function(_EmscriptenEH2) {
    "use strict";
    function CppException2(excPtr) {
      var _this;
      _classCallCheck(this, CppException2);
      _this = _callSuper(this, CppException2, [excPtr]);
      _this.excPtr = excPtr;
      var excInfo = getExceptionMessage(_this);
      _this.name = excInfo[0];
      _this.message = excInfo[1];
      return _this;
    }
    _inherits(CppException2, _EmscriptenEH2);
    return _createClass(CppException2);
  })(EmscriptenEH);
  var runtimeDebug = true;
  function dbg() {
    var _console;
    if (!runtimeDebug && typeof runtimeDebug != "undefined") return;
    (_console = console).warn.apply(_console, arguments);
  }
  (function() {
    var h16 = new Int16Array(1);
    var h8 = new Int8Array(h16.buffer);
    h16[0] = 25459;
    if (h8[0] !== 115 || h8[1] !== 99) abort("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
  })();
  function consumedModuleProp(prop) {
    if (!Object.getOwnPropertyDescriptor(Module, prop)) {
      Object.defineProperty(Module, prop, { configurable: true, set: function set() {
        abort("Attempt to set `Module.".concat(prop, "` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'"));
      } });
    }
  }
  function makeInvalidEarlyAccess(name) {
    return function() {
      return assert(false, "call to '".concat(name, "' via reference taken before Wasm module initialization"));
    };
  }
  function ignoredModuleProp(prop) {
    if (Object.getOwnPropertyDescriptor(Module, prop)) {
      abort("`Module.".concat(prop, "` was supplied but `").concat(prop, "` not included in INCOMING_MODULE_JS_API"));
    }
  }
  function isExportedByForceFilesystem(name) {
    return name === "FS_createPath" || name === "FS_createDataFile" || name === "FS_createPreloadedFile" || name === "FS_preloadFile" || name === "FS_unlink" || name === "addRunDependency" || name === "FS_createLazyFile" || name === "FS_createDevice" || name === "removeRunDependency";
  }
  function missingLibrarySymbol(sym) {
    unexportedRuntimeSymbol(sym);
  }
  function unexportedRuntimeSymbol(sym) {
    if (!Object.getOwnPropertyDescriptor(Module, sym)) {
      Object.defineProperty(Module, sym, { configurable: true, get: function get() {
        var msg = "'".concat(sym, "' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)");
        if (isExportedByForceFilesystem(sym)) {
          msg += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you";
        }
        abort(msg);
      } });
    }
  }
  var MAX_UINT8 = Math.pow(2, 8) - 1;
  var MAX_UINT16 = Math.pow(2, 16) - 1;
  var MAX_UINT32 = Math.pow(2, 32) - 1;
  var MAX_UINT53 = Math.pow(2, 53) - 1;
  var MAX_UINT64 = Math.pow(2, 64) - 1;
  var MIN_INT8 = -Math.pow(2, 8 - 1);
  var MIN_INT16 = -Math.pow(2, 16 - 1);
  var MIN_INT32 = -Math.pow(2, 32 - 1);
  var MIN_INT53 = -Math.pow(2, 53 - 1);
  var MIN_INT64 = -Math.pow(2, 64 - 1);
  function checkInt(value, bits, min, max) {
    assert(Number.isInteger(Number(value)), "attempt to write non-integer (".concat(value, ") into integer heap"));
    assert(value <= max, "value (".concat(value, ") too large to write as ").concat(bits, "-bit value"));
    assert(value >= min, "value (".concat(value, ") too small to write as ").concat(bits, "-bit value"));
  }
  var checkInt8 = function checkInt82(value) {
    return checkInt(value, 8, MIN_INT8, MAX_UINT8);
  };
  var checkInt16 = function checkInt162(value) {
    return checkInt(value, 16, MIN_INT16, MAX_UINT16);
  };
  var checkInt32 = function checkInt322(value) {
    return checkInt(value, 32, MIN_INT32, MAX_UINT32);
  };
  var checkInt64 = function checkInt642(value) {
    return checkInt(value, 64, MIN_INT64, MAX_UINT64);
  };
  var readyPromiseResolve, readyPromiseReject;
  var runtimeInitialized = false;
  function updateMemoryViews() {
    var b = wasmMemory.buffer;
    HEAP8 = new Int8Array(b);
    HEAP16 = new Int16Array(b);
    HEAPU8 = new Uint8Array(b);
    HEAPU16 = new Uint16Array(b);
    HEAP32 = new Int32Array(b);
    HEAPU32 = new Uint32Array(b);
    Module["HEAPF32"] = HEAPF32 = new Float32Array(b);
    HEAPF64 = new Float64Array(b);
  }
  assert(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
  function preRun() {
    if (Module["preRun"]) {
      if (typeof Module["preRun"] == "function") Module["preRun"] = [Module["preRun"]];
      while (Module["preRun"].length) {
        addOnPreRun(Module["preRun"].shift());
      }
    }
    consumedModuleProp("preRun");
    callRuntimeCallbacks(onPreRuns);
  }
  function initRuntime() {
    assert(!runtimeInitialized);
    runtimeInitialized = true;
    setStackLimits();
    checkStackCookie();
    if (!Module["noFSInit"] && !FS.initialized) FS.init();
    TTY.init();
    wasmExports["__wasm_call_ctors"]();
    FS.ignorePermissions = false;
  }
  function postRun() {
    checkStackCookie();
    if (Module["postRun"]) {
      if (typeof Module["postRun"] == "function") Module["postRun"] = [Module["postRun"]];
      while (Module["postRun"].length) {
        addOnPostRun(Module["postRun"].shift());
      }
    }
    consumedModuleProp("postRun");
    callRuntimeCallbacks(onPostRuns);
  }
  function abort(what) {
    var _Module$onAbort, _readyPromiseReject;
    (_Module$onAbort = Module["onAbort"]) === null || _Module$onAbort === void 0 || _Module$onAbort.call(Module, what);
    what = "Aborted(".concat(what, ")");
    err(what);
    ABORT = true;
    var e = new WebAssembly.RuntimeError(what);
    (_readyPromiseReject = readyPromiseReject) === null || _readyPromiseReject === void 0 || _readyPromiseReject(e);
    throw e;
  }
  function createExportWrapper(name, nargs) {
    return function() {
      assert(runtimeInitialized, "native function `".concat(name, "` called before runtime initialization"));
      var f = wasmExports[name];
      assert(f, "exported native function `".concat(name, "` not found"));
      assert(arguments.length <= nargs, "native function `".concat(name, "` called with ").concat(arguments.length, " args but expects ").concat(nargs));
      return f.apply(void 0, arguments);
    };
  }
  var wasmBinaryFile;
  function findWasmBinary() {
    if (Module["locateFile"]) {
      return locateFile("surge-wasm.wasm");
    }
    return new URL("surge-wasm.wasm", import_meta.url).href;
  }
  function getBinarySync(file) {
    if (file == wasmBinaryFile && wasmBinary) {
      return new Uint8Array(wasmBinary);
    }
    if (readBinary) {
      return readBinary(file);
    }
    throw "both async and sync fetching of the wasm failed";
  }
  function getWasmBinary(_x7) {
    return _getWasmBinary.apply(this, arguments);
  }
  function _getWasmBinary() {
    _getWasmBinary = _asyncToGenerator(_regenerator().m(function _callee9(binaryFile) {
      var response, _t3;
      return _regenerator().w(function(_context9) {
        while (1) switch (_context9.p = _context9.n) {
          case 0:
            if (wasmBinary) {
              _context9.n = 4;
              break;
            }
            _context9.p = 1;
            _context9.n = 2;
            return readAsync(binaryFile);
          case 2:
            response = _context9.v;
            return _context9.a(2, new Uint8Array(response));
          case 3:
            _context9.p = 3;
            _t3 = _context9.v;
          case 4:
            return _context9.a(2, getBinarySync(binaryFile));
        }
      }, _callee9, null, [[1, 3]]);
    }));
    return _getWasmBinary.apply(this, arguments);
  }
  function instantiateArrayBuffer(_x8, _x9) {
    return _instantiateArrayBuffer.apply(this, arguments);
  }
  function _instantiateArrayBuffer() {
    _instantiateArrayBuffer = _asyncToGenerator(_regenerator().m(function _callee0(binaryFile, imports) {
      var binary, instance, _t4;
      return _regenerator().w(function(_context0) {
        while (1) switch (_context0.p = _context0.n) {
          case 0:
            _context0.p = 0;
            _context0.n = 1;
            return getWasmBinary(binaryFile);
          case 1:
            binary = _context0.v;
            _context0.n = 2;
            return WebAssembly.instantiate(binary, imports);
          case 2:
            instance = _context0.v;
            return _context0.a(2, instance);
          case 3:
            _context0.p = 3;
            _t4 = _context0.v;
            err("failed to asynchronously prepare wasm: ".concat(_t4));
            if (isFileURI(binaryFile)) {
              err("warning: Loading from a file URI (".concat(binaryFile, ") is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing"));
            }
            abort(_t4);
          case 4:
            return _context0.a(2);
        }
      }, _callee0, null, [[0, 3]]);
    }));
    return _instantiateArrayBuffer.apply(this, arguments);
  }
  function instantiateAsync(_x0, _x1, _x10) {
    return _instantiateAsync.apply(this, arguments);
  }
  function _instantiateAsync() {
    _instantiateAsync = _asyncToGenerator(_regenerator().m(function _callee1(binary, binaryFile, imports) {
      var response, instantiationResult, _t5;
      return _regenerator().w(function(_context1) {
        while (1) switch (_context1.p = _context1.n) {
          case 0:
            if (!(!binary && WebAssembly.instantiateStreaming)) {
              _context1.n = 4;
              break;
            }
            _context1.p = 1;
            response = fetch(binaryFile, { credentials: "same-origin" });
            _context1.n = 2;
            return WebAssembly.instantiateStreaming(response, imports);
          case 2:
            instantiationResult = _context1.v;
            return _context1.a(2, instantiationResult);
          case 3:
            _context1.p = 3;
            _t5 = _context1.v;
            err("wasm streaming compile failed: ".concat(_t5));
            err("falling back to ArrayBuffer instantiation");
          case 4:
            return _context1.a(2, instantiateArrayBuffer(binaryFile, imports));
        }
      }, _callee1, null, [[1, 3]]);
    }));
    return _instantiateAsync.apply(this, arguments);
  }
  function getWasmImports() {
    var imports = { env: wasmImports, wasi_snapshot_preview1: wasmImports };
    return imports;
  }
  function createWasm() {
    return _createWasm.apply(this, arguments);
  }
  function _createWasm() {
    _createWasm = _asyncToGenerator(_regenerator().m(function _callee10() {
      var receiveInstance, trueModule, receiveInstantiationResult, info, result, exports;
      return _regenerator().w(function(_context10) {
        while (1) switch (_context10.n) {
          case 0:
            receiveInstantiationResult = function _receiveInstantiation(result2) {
              assert(Module === trueModule, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?");
              trueModule = null;
              return receiveInstance(result2["instance"]);
            };
            receiveInstance = function _receiveInstance(instance, module) {
              wasmExports = instance.exports;
              assignWasmExports(wasmExports);
              updateMemoryViews();
              return wasmExports;
            };
            trueModule = Module;
            info = getWasmImports();
            if (!Module["instantiateWasm"]) {
              _context10.n = 1;
              break;
            }
            return _context10.a(2, new Promise(function(resolve, reject) {
              try {
                Module["instantiateWasm"](info, function(inst, mod) {
                  resolve(receiveInstance(inst, mod));
                });
              } catch (e) {
                err("Module.instantiateWasm callback failed with error: ".concat(e));
                reject(e);
              }
            }));
          case 1:
            wasmBinaryFile !== null && wasmBinaryFile !== void 0 ? wasmBinaryFile : wasmBinaryFile = findWasmBinary();
            _context10.n = 2;
            return instantiateAsync(wasmBinary, wasmBinaryFile, info);
          case 2:
            result = _context10.v;
            exports = receiveInstantiationResult(result);
            return _context10.a(2, exports);
        }
      }, _callee10);
    }));
    return _createWasm.apply(this, arguments);
  }
  var tempDouble;
  var tempI64;
  var ExitStatus = _createClass(function ExitStatus2(status) {
    "use strict";
    _classCallCheck(this, ExitStatus2);
    _defineProperty(this, "name", "ExitStatus");
    this.message = "Program terminated with exit(".concat(status, ")");
    this.status = status;
  });
  var HEAP16;
  var HEAP32;
  var HEAP8;
  var HEAPF32;
  var HEAPF64;
  var HEAPU16;
  var HEAPU32;
  var HEAPU8;
  var callRuntimeCallbacks = function callRuntimeCallbacks2(callbacks) {
    while (callbacks.length > 0) {
      callbacks.shift()(Module);
    }
  };
  var onPostRuns = [];
  var addOnPostRun = function addOnPostRun2(cb) {
    return onPostRuns.push(cb);
  };
  var onPreRuns = [];
  var addOnPreRun = function addOnPreRun2(cb) {
    return onPreRuns.push(cb);
  };
  var noExitRuntime = true;
  function ptrToString(ptr) {
    assert(typeof ptr === "number", "ptrToString expects a number, got ".concat(_typeof(ptr)));
    ptr >>>= 0;
    return "0x" + ptr.toString(16).padStart(8, "0");
  }
  var setStackLimits = function setStackLimits2() {
    var stackLow = _emscripten_stack_get_base();
    var stackHigh = _emscripten_stack_get_end();
    ___set_stack_limits(stackLow, stackHigh);
  };
  var stackRestore = function stackRestore2(val) {
    return __emscripten_stack_restore(val);
  };
  var stackSave = function stackSave2() {
    return _emscripten_stack_get_current();
  };
  var _warnOnce = function warnOnce(text) {
    _warnOnce.shown || (_warnOnce.shown = {});
    if (!_warnOnce.shown[text]) {
      _warnOnce.shown[text] = 1;
      err(text);
    }
  };
  var UTF8Decoder = globalThis.TextDecoder && new TextDecoder();
  var findStringEnd = function findStringEnd2(heapOrArray, idx, maxBytesToRead, ignoreNul) {
    var maxIdx = idx + maxBytesToRead;
    if (ignoreNul) return maxIdx;
    while (heapOrArray[idx] && !(idx >= maxIdx)) ++idx;
    return idx;
  };
  var UTF8ArrayToString = function UTF8ArrayToString2(heapOrArray) {
    var idx = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
    var maxBytesToRead = arguments.length > 2 ? arguments[2] : void 0;
    var ignoreNul = arguments.length > 3 ? arguments[3] : void 0;
    var endPtr = findStringEnd(heapOrArray, idx, maxBytesToRead, ignoreNul);
    if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) {
      return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
    }
    var str = "";
    while (idx < endPtr) {
      var u0 = heapOrArray[idx++];
      if (!(u0 & 128)) {
        str += String.fromCharCode(u0);
        continue;
      }
      var u1 = heapOrArray[idx++] & 63;
      if ((u0 & 224) == 192) {
        str += String.fromCharCode((u0 & 31) << 6 | u1);
        continue;
      }
      var u2 = heapOrArray[idx++] & 63;
      if ((u0 & 240) == 224) {
        u0 = (u0 & 15) << 12 | u1 << 6 | u2;
      } else {
        if ((u0 & 248) != 240) _warnOnce("Invalid UTF-8 leading byte ".concat(ptrToString(u0), " encountered when deserializing a UTF-8 string in wasm memory to a JS string!"));
        u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
      }
      if (u0 < 65536) {
        str += String.fromCharCode(u0);
      } else {
        var ch = u0 - 65536;
        str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
      }
    }
    return str;
  };
  var UTF8ToString = function UTF8ToString2(ptr, maxBytesToRead, ignoreNul) {
    assert(typeof ptr == "number", "UTF8ToString expects a number (got ".concat(_typeof(ptr), ")"));
    return ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead, ignoreNul) : "";
  };
  var ___assert_fail = function ___assert_fail2(condition, filename, line, func) {
    return abort("Assertion failed: ".concat(UTF8ToString(condition), ", at: ") + [filename ? UTF8ToString(filename) : "unknown filename", line, func ? UTF8ToString(func) : "unknown function"]);
  };
  var wasmTableMirror = [];
  var getWasmTableEntry = function getWasmTableEntry2(funcPtr) {
    var func = wasmTableMirror[funcPtr];
    if (!func) {
      wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
    }
    assert(wasmTable.get(funcPtr) == func, "JavaScript-side Wasm function table mirror is out of date!");
    return func;
  };
  var ___call_sighandler = function ___call_sighandler2(fp, sig) {
    return getWasmTableEntry(fp)(sig);
  };
  var exceptionCaught = [];
  var uncaughtExceptionCount = 0;
  var ___cxa_begin_catch = function ___cxa_begin_catch2(ptr) {
    var info = new ExceptionInfo(ptr);
    if (!info.get_caught()) {
      info.set_caught(true);
      uncaughtExceptionCount--;
    }
    info.set_rethrown(false);
    exceptionCaught.push(info);
    return ___cxa_get_exception_ptr(ptr);
  };
  var exceptionLast = null;
  var ___cxa_end_catch = function ___cxa_end_catch2() {
    _setThrew(0, 0);
    assert(exceptionCaught.length > 0);
    var info = exceptionCaught.pop();
    ___cxa_decrement_exception_refcount(info.excPtr);
    exceptionLast = null;
  };
  var ExceptionInfo = (function() {
    "use strict";
    function ExceptionInfo2(excPtr) {
      _classCallCheck(this, ExceptionInfo2);
      this.excPtr = excPtr;
      this.ptr = excPtr - 24;
    }
    return _createClass(ExceptionInfo2, [{ key: "set_type", value: function set_type(type) {
      HEAPU32[this.ptr + 4 >> 2] = type;
    } }, { key: "get_type", value: function get_type() {
      return HEAPU32[this.ptr + 4 >> 2];
    } }, { key: "set_destructor", value: function set_destructor(destructor) {
      HEAPU32[this.ptr + 8 >> 2] = destructor;
    } }, { key: "get_destructor", value: function get_destructor() {
      return HEAPU32[this.ptr + 8 >> 2];
    } }, { key: "set_caught", value: function set_caught(caught) {
      caught = caught ? 1 : 0;
      HEAP8[this.ptr + 12] = caught;
      checkInt8(caught);
    } }, { key: "get_caught", value: function get_caught() {
      return HEAP8[this.ptr + 12] != 0;
    } }, { key: "set_rethrown", value: function set_rethrown(rethrown) {
      rethrown = rethrown ? 1 : 0;
      HEAP8[this.ptr + 13] = rethrown;
      checkInt8(rethrown);
    } }, { key: "get_rethrown", value: function get_rethrown() {
      return HEAP8[this.ptr + 13] != 0;
    } }, { key: "init", value: function init(type, destructor) {
      this.set_adjusted_ptr(0);
      this.set_type(type);
      this.set_destructor(destructor);
    } }, { key: "set_adjusted_ptr", value: function set_adjusted_ptr(adjustedPtr) {
      HEAPU32[this.ptr + 16 >> 2] = adjustedPtr;
    } }, { key: "get_adjusted_ptr", value: function get_adjusted_ptr() {
      return HEAPU32[this.ptr + 16 >> 2];
    } }]);
  })();
  var setTempRet0 = function setTempRet02(val) {
    return __emscripten_tempret_set(val);
  };
  var findMatchingCatch = function findMatchingCatch2(args) {
    var _exceptionLast;
    var thrown = (_exceptionLast = exceptionLast) === null || _exceptionLast === void 0 ? void 0 : _exceptionLast.excPtr;
    if (!thrown) {
      setTempRet0(0);
      return 0;
    }
    var info = new ExceptionInfo(thrown);
    info.set_adjusted_ptr(thrown);
    var thrownType = info.get_type();
    if (!thrownType) {
      setTempRet0(0);
      return thrown;
    }
    var _iterator3 = _createForOfIteratorHelper(args), _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
        var caughtType = _step3.value;
        if (caughtType === 0 || caughtType === thrownType) {
          break;
        }
        var adjusted_ptr_addr = info.ptr + 16;
        if (___cxa_can_catch(caughtType, thrownType, adjusted_ptr_addr)) {
          setTempRet0(caughtType);
          return thrown;
        }
      }
    } catch (err2) {
      _iterator3.e(err2);
    } finally {
      _iterator3.f();
    }
    setTempRet0(thrownType);
    return thrown;
  };
  var ___cxa_find_matching_catch_2 = function ___cxa_find_matching_catch_22() {
    return findMatchingCatch([]);
  };
  var ___cxa_find_matching_catch_3 = function ___cxa_find_matching_catch_32(arg0) {
    return findMatchingCatch([arg0]);
  };
  var ___cxa_rethrow = function ___cxa_rethrow2() {
    if (!exceptionCaught.length) {
      abort("no exception to throw");
    }
    var info = exceptionCaught.at(-1);
    var ptr = info.excPtr;
    info.set_rethrown(true);
    info.set_caught(false);
    uncaughtExceptionCount++;
    ___cxa_increment_exception_refcount(ptr);
    exceptionLast = new CppException(ptr);
    throw exceptionLast;
  };
  var stackAlloc = function stackAlloc2(sz) {
    return __emscripten_stack_alloc(sz);
  };
  var getExceptionMessageCommon = function getExceptionMessageCommon2(ptr) {
    var sp = stackSave();
    var type_addr_addr = stackAlloc(4);
    var message_addr_addr = stackAlloc(4);
    ___get_exception_message(ptr, type_addr_addr, message_addr_addr);
    var type_addr = HEAPU32[type_addr_addr >> 2];
    var message_addr = HEAPU32[message_addr_addr >> 2];
    var type = UTF8ToString(type_addr);
    _free(type_addr);
    var message;
    if (message_addr) {
      message = UTF8ToString(message_addr);
      _free(message_addr);
    }
    stackRestore(sp);
    return [type, message];
  };
  var getExceptionMessage = function getExceptionMessage2(exn) {
    return getExceptionMessageCommon(exn.excPtr);
  };
  var decrementExceptionRefcount = function decrementExceptionRefcount2(exn) {
    return ___cxa_decrement_exception_refcount(exn.excPtr);
  };
  var ___cxa_throw = function ___cxa_throw2(ptr, type, destructor) {
    var info = new ExceptionInfo(ptr);
    info.init(type, destructor);
    ___cxa_increment_exception_refcount(ptr);
    exceptionLast = new CppException(ptr);
    uncaughtExceptionCount++;
    throw exceptionLast;
  };
  var ___cxa_uncaught_exceptions = function ___cxa_uncaught_exceptions2() {
    return uncaughtExceptionCount;
  };
  var ___handle_stack_overflow = function ___handle_stack_overflow2(requested) {
    var base = _emscripten_stack_get_base();
    var end = _emscripten_stack_get_end();
    abort("stack overflow (Attempt to set SP to ".concat(ptrToString(requested)) + ", with stack limits [".concat(ptrToString(end), " - ").concat(ptrToString(base)) + "]). If you require more stack space build with -sSTACK_SIZE=<bytes>");
  };
  var ___resumeException = function ___resumeException2(ptr) {
    if (!exceptionLast) {
      exceptionLast = new CppException(ptr);
    }
    throw exceptionLast;
  };
  var PATH = { isAbs: function isAbs(path) {
    return path.charAt(0) === "/";
  }, splitPath: function splitPath(filename) {
    var splitPathRe = /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;
    return splitPathRe.exec(filename).slice(1);
  }, normalizeArray: function normalizeArray(parts, allowAboveRoot) {
    var up = 0;
    for (var i = parts.length - 1; i >= 0; i--) {
      var last = parts[i];
      if (last === ".") {
        parts.splice(i, 1);
      } else if (last === "..") {
        parts.splice(i, 1);
        up++;
      } else if (up) {
        parts.splice(i, 1);
        up--;
      }
    }
    if (allowAboveRoot) {
      for (; up; up--) {
        parts.unshift("..");
      }
    }
    return parts;
  }, normalize: function normalize(path) {
    var isAbsolute = PATH.isAbs(path), trailingSlash = path.slice(-1) === "/";
    path = PATH.normalizeArray(path.split("/").filter(function(p) {
      return !!p;
    }), !isAbsolute).join("/");
    if (!path && !isAbsolute) {
      path = ".";
    }
    if (path && trailingSlash) {
      path += "/";
    }
    return (isAbsolute ? "/" : "") + path;
  }, dirname: function dirname(path) {
    var result = PATH.splitPath(path), root = result[0], dir = result[1];
    if (!root && !dir) {
      return ".";
    }
    if (dir) {
      dir = dir.slice(0, -1);
    }
    return root + dir;
  }, basename: function basename(path) {
    return path && path.match(/([^\/]+|\/)\/*$/)[1];
  }, join: function join() {
    for (var _len = arguments.length, paths = new Array(_len), _key = 0; _key < _len; _key++) {
      paths[_key] = arguments[_key];
    }
    return PATH.normalize(paths.join("/"));
  }, join2: function join2(l, r) {
    return PATH.normalize(l + "/" + r);
  } };
  var initRandomFill = function initRandomFill2() {
    return function(view) {
      return crypto.getRandomValues(view), 0;
    };
  };
  var _randomFill = function randomFill(view) {
    return (_randomFill = initRandomFill())(view);
  };
  var PATH_FS = { resolve: function resolve() {
    var resolvedPath = "", resolvedAbsolute = false;
    for (var i = arguments.length - 1; i >= -1 && !resolvedAbsolute; i--) {
      var path = i >= 0 ? i < 0 || arguments.length <= i ? void 0 : arguments[i] : FS.cwd();
      if (typeof path != "string") {
        throw new TypeError("Arguments to path.resolve must be strings");
      } else if (!path) {
        return "";
      }
      resolvedPath = path + "/" + resolvedPath;
      resolvedAbsolute = PATH.isAbs(path);
    }
    resolvedPath = PATH.normalizeArray(resolvedPath.split("/").filter(function(p) {
      return !!p;
    }), !resolvedAbsolute).join("/");
    return (resolvedAbsolute ? "/" : "") + resolvedPath || ".";
  }, relative: function relative(from, to) {
    from = PATH_FS.resolve(from).slice(1);
    to = PATH_FS.resolve(to).slice(1);
    function trim(arr) {
      var start = 0;
      for (; start < arr.length; start++) {
        if (arr[start] !== "") break;
      }
      var end = arr.length - 1;
      for (; end >= 0; end--) {
        if (arr[end] !== "") break;
      }
      if (start > end) return [];
      return arr.slice(start, end - start + 1);
    }
    var fromParts = trim(from.split("/"));
    var toParts = trim(to.split("/"));
    var length = Math.min(fromParts.length, toParts.length);
    var samePartsLength = length;
    for (var i = 0; i < length; i++) {
      if (fromParts[i] !== toParts[i]) {
        samePartsLength = i;
        break;
      }
    }
    var outputParts = [];
    for (var i = samePartsLength; i < fromParts.length; i++) {
      outputParts.push("..");
    }
    outputParts = outputParts.concat(toParts.slice(samePartsLength));
    return outputParts.join("/");
  } };
  var FS_stdin_getChar_buffer = [];
  var lengthBytesUTF8 = function lengthBytesUTF82(str) {
    var len = 0;
    for (var i = 0; i < str.length; ++i) {
      var c = str.charCodeAt(i);
      if (c <= 127) {
        len++;
      } else if (c <= 2047) {
        len += 2;
      } else if (c >= 55296 && c <= 57343) {
        len += 4;
        ++i;
      } else {
        len += 3;
      }
    }
    return len;
  };
  var stringToUTF8Array = function stringToUTF8Array2(str, heap, outIdx, maxBytesToWrite) {
    assert(typeof str === "string", "stringToUTF8Array expects a string (got ".concat(_typeof(str), ")"));
    if (!(maxBytesToWrite > 0)) return 0;
    var startIdx = outIdx;
    var endIdx = outIdx + maxBytesToWrite - 1;
    for (var i = 0; i < str.length; ++i) {
      var u = str.codePointAt(i);
      if (u <= 127) {
        if (outIdx >= endIdx) break;
        heap[outIdx++] = u;
      } else if (u <= 2047) {
        if (outIdx + 1 >= endIdx) break;
        heap[outIdx++] = 192 | u >> 6;
        heap[outIdx++] = 128 | u & 63;
      } else if (u <= 65535) {
        if (outIdx + 2 >= endIdx) break;
        heap[outIdx++] = 224 | u >> 12;
        heap[outIdx++] = 128 | u >> 6 & 63;
        heap[outIdx++] = 128 | u & 63;
      } else {
        if (outIdx + 3 >= endIdx) break;
        if (u > 1114111) _warnOnce("Invalid Unicode code point ".concat(ptrToString(u), " encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."));
        heap[outIdx++] = 240 | u >> 18;
        heap[outIdx++] = 128 | u >> 12 & 63;
        heap[outIdx++] = 128 | u >> 6 & 63;
        heap[outIdx++] = 128 | u & 63;
        i++;
      }
    }
    heap[outIdx] = 0;
    return outIdx - startIdx;
  };
  var intArrayFromString = function intArrayFromString2(stringy, dontAddNull, length) {
    var len = length > 0 ? length : lengthBytesUTF8(stringy) + 1;
    var u8array = new Array(len);
    var numBytesWritten = stringToUTF8Array(stringy, u8array, 0, u8array.length);
    if (dontAddNull) u8array.length = numBytesWritten;
    return u8array;
  };
  var FS_stdin_getChar = function FS_stdin_getChar2() {
    if (!FS_stdin_getChar_buffer.length) {
      var _globalThis$window;
      var result = null;
      if ((_globalThis$window = globalThis.window) !== null && _globalThis$window !== void 0 && _globalThis$window.prompt) {
        result = window.prompt("Input: ");
        if (result !== null) {
          result += "\n";
        }
      } else {
      }
      if (!result) {
        return null;
      }
      FS_stdin_getChar_buffer = intArrayFromString(result, true);
    }
    return FS_stdin_getChar_buffer.shift();
  };
  var TTY = { ttys: [], init: function init() {
  }, shutdown: function shutdown() {
  }, register: function register(dev, ops) {
    TTY.ttys[dev] = { input: [], output: [], ops };
    FS.registerDevice(dev, TTY.stream_ops);
  }, stream_ops: { open: function open(stream) {
    var tty = TTY.ttys[stream.node.rdev];
    if (!tty) {
      throw new FS.ErrnoError(43);
    }
    stream.tty = tty;
    stream.seekable = false;
  }, close: function close(stream) {
    stream.tty.ops.fsync(stream.tty);
  }, fsync: function fsync(stream) {
    stream.tty.ops.fsync(stream.tty);
  }, read: function read(stream, buffer, offset, length, pos) {
    if (!stream.tty || !stream.tty.ops.get_char) {
      throw new FS.ErrnoError(60);
    }
    var bytesRead = 0;
    for (var i = 0; i < length; i++) {
      var result;
      try {
        result = stream.tty.ops.get_char(stream.tty);
      } catch (e) {
        throw new FS.ErrnoError(29);
      }
      if (result === void 0 && bytesRead === 0) {
        throw new FS.ErrnoError(6);
      }
      if (result === null || result === void 0) break;
      bytesRead++;
      buffer[offset + i] = result;
    }
    if (bytesRead) {
      stream.node.atime = Date.now();
    }
    return bytesRead;
  }, write: function write(stream, buffer, offset, length, pos) {
    if (!stream.tty || !stream.tty.ops.put_char) {
      throw new FS.ErrnoError(60);
    }
    try {
      for (var i = 0; i < length; i++) {
        stream.tty.ops.put_char(stream.tty, buffer[offset + i]);
      }
    } catch (e) {
      throw new FS.ErrnoError(29);
    }
    if (length) {
      stream.node.mtime = stream.node.ctime = Date.now();
    }
    return i;
  } }, default_tty_ops: { get_char: function get_char(tty) {
    return FS_stdin_getChar();
  }, put_char: function put_char(tty, val) {
    if (val === null || val === 10) {
      out(UTF8ArrayToString(tty.output));
      tty.output = [];
    } else {
      if (val != 0) tty.output.push(val);
    }
  }, fsync: function fsync(tty) {
    var _tty$output;
    if (((_tty$output = tty.output) === null || _tty$output === void 0 ? void 0 : _tty$output.length) > 0) {
      out(UTF8ArrayToString(tty.output));
      tty.output = [];
    }
  }, ioctl_tcgets: function ioctl_tcgets(tty) {
    return { c_iflag: 25856, c_oflag: 5, c_cflag: 191, c_lflag: 35387, c_cc: [3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
  }, ioctl_tcsets: function ioctl_tcsets(tty, optional_actions, data) {
    return 0;
  }, ioctl_tiocgwinsz: function ioctl_tiocgwinsz(tty) {
    return [24, 80];
  } }, default_tty1_ops: { put_char: function put_char(tty, val) {
    if (val === null || val === 10) {
      err(UTF8ArrayToString(tty.output));
      tty.output = [];
    } else {
      if (val != 0) tty.output.push(val);
    }
  }, fsync: function fsync(tty) {
    var _tty$output2;
    if (((_tty$output2 = tty.output) === null || _tty$output2 === void 0 ? void 0 : _tty$output2.length) > 0) {
      err(UTF8ArrayToString(tty.output));
      tty.output = [];
    }
  } } };
  var mmapAlloc = function mmapAlloc2(size) {
    abort("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported");
  };
  var MEMFS = { ops_table: null, mount: function mount(_mount) {
    return MEMFS.createNode(null, "/", 16895, 0);
  }, createNode: function createNode(parent, name, mode, dev) {
    if (FS.isBlkdev(mode) || FS.isFIFO(mode)) {
      throw new FS.ErrnoError(63);
    }
    MEMFS.ops_table || (MEMFS.ops_table = { dir: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, lookup: MEMFS.node_ops.lookup, mknod: MEMFS.node_ops.mknod, rename: MEMFS.node_ops.rename, unlink: MEMFS.node_ops.unlink, rmdir: MEMFS.node_ops.rmdir, readdir: MEMFS.node_ops.readdir, symlink: MEMFS.node_ops.symlink }, stream: { llseek: MEMFS.stream_ops.llseek } }, file: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: { llseek: MEMFS.stream_ops.llseek, read: MEMFS.stream_ops.read, write: MEMFS.stream_ops.write, mmap: MEMFS.stream_ops.mmap, msync: MEMFS.stream_ops.msync } }, link: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, readlink: MEMFS.node_ops.readlink }, stream: {} }, chrdev: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: FS.chrdev_stream_ops } });
    var node = FS.createNode(parent, name, mode, dev);
    if (FS.isDir(node.mode)) {
      node.node_ops = MEMFS.ops_table.dir.node;
      node.stream_ops = MEMFS.ops_table.dir.stream;
      node.contents = {};
    } else if (FS.isFile(node.mode)) {
      var _MEMFS$emptyFileConte;
      node.node_ops = MEMFS.ops_table.file.node;
      node.stream_ops = MEMFS.ops_table.file.stream;
      node.usedBytes = 0;
      node.contents = (_MEMFS$emptyFileConte = MEMFS.emptyFileContents) !== null && _MEMFS$emptyFileConte !== void 0 ? _MEMFS$emptyFileConte : MEMFS.emptyFileContents = new Uint8Array(0);
    } else if (FS.isLink(node.mode)) {
      node.node_ops = MEMFS.ops_table.link.node;
      node.stream_ops = MEMFS.ops_table.link.stream;
    } else if (FS.isChrdev(node.mode)) {
      node.node_ops = MEMFS.ops_table.chrdev.node;
      node.stream_ops = MEMFS.ops_table.chrdev.stream;
    }
    node.atime = node.mtime = node.ctime = Date.now();
    if (parent) {
      parent.contents[name] = node;
      parent.atime = parent.mtime = parent.ctime = node.atime;
    }
    return node;
  }, getFileDataAsTypedArray: function getFileDataAsTypedArray(node) {
    assert(FS.isFile(node.mode), "getFileDataAsTypedArray called on non-file");
    return node.contents.subarray(0, node.usedBytes);
  }, expandFileStorage: function expandFileStorage(node, newCapacity) {
    var prevCapacity = node.contents.length;
    if (prevCapacity >= newCapacity) return;
    var CAPACITY_DOUBLING_MAX = 1024 * 1024;
    newCapacity = Math.max(newCapacity, prevCapacity * (prevCapacity < CAPACITY_DOUBLING_MAX ? 2 : 1.125) >>> 0);
    if (prevCapacity) newCapacity = Math.max(newCapacity, 256);
    var oldContents = MEMFS.getFileDataAsTypedArray(node);
    node.contents = new Uint8Array(newCapacity);
    node.contents.set(oldContents);
  }, resizeFileStorage: function resizeFileStorage(node, newSize) {
    if (node.usedBytes == newSize) return;
    var oldContents = node.contents;
    node.contents = new Uint8Array(newSize);
    node.contents.set(oldContents.subarray(0, Math.min(newSize, node.usedBytes)));
    node.usedBytes = newSize;
  }, node_ops: { getattr: function getattr(node) {
    var attr = {};
    attr.dev = FS.isChrdev(node.mode) ? node.id : 1;
    attr.ino = node.id;
    attr.mode = node.mode;
    attr.nlink = 1;
    attr.uid = 0;
    attr.gid = 0;
    attr.rdev = node.rdev;
    if (FS.isDir(node.mode)) {
      attr.size = 4096;
    } else if (FS.isFile(node.mode)) {
      attr.size = node.usedBytes;
    } else if (FS.isLink(node.mode)) {
      attr.size = node.link.length;
    } else {
      attr.size = 0;
    }
    attr.atime = new Date(node.atime);
    attr.mtime = new Date(node.mtime);
    attr.ctime = new Date(node.ctime);
    attr.blksize = 4096;
    attr.blocks = Math.ceil(attr.size / attr.blksize);
    return attr;
  }, setattr: function setattr(node, attr) {
    for (var _i3 = 0, _arr = ["mode", "atime", "mtime", "ctime"]; _i3 < _arr.length; _i3++) {
      var key = _arr[_i3];
      if (attr[key] != null) {
        node[key] = attr[key];
      }
    }
    if (attr.size !== void 0) {
      MEMFS.resizeFileStorage(node, attr.size);
    }
  }, lookup: function lookup(parent, name) {
    throw new FS.ErrnoError(44);
  }, mknod: function mknod(parent, name, mode, dev) {
    return MEMFS.createNode(parent, name, mode, dev);
  }, rename: function rename(old_node, new_dir, new_name) {
    var new_node;
    try {
      new_node = FS.lookupNode(new_dir, new_name);
    } catch (e) {
    }
    if (new_node) {
      if (FS.isDir(old_node.mode)) {
        for (var i in new_node.contents) {
          throw new FS.ErrnoError(55);
        }
      }
      FS.hashRemoveNode(new_node);
    }
    delete old_node.parent.contents[old_node.name];
    new_dir.contents[new_name] = old_node;
    old_node.name = new_name;
    new_dir.ctime = new_dir.mtime = old_node.parent.ctime = old_node.parent.mtime = Date.now();
  }, unlink: function unlink(parent, name) {
    delete parent.contents[name];
    parent.ctime = parent.mtime = Date.now();
  }, rmdir: function rmdir(parent, name) {
    var node = FS.lookupNode(parent, name);
    for (var i in node.contents) {
      throw new FS.ErrnoError(55);
    }
    delete parent.contents[name];
    parent.ctime = parent.mtime = Date.now();
  }, readdir: function readdir(node) {
    return [".", ".."].concat(_toConsumableArray(Object.keys(node.contents)));
  }, symlink: function symlink(parent, newname, oldpath) {
    var node = MEMFS.createNode(parent, newname, 511 | 40960, 0);
    node.link = oldpath;
    return node;
  }, readlink: function readlink(node) {
    if (!FS.isLink(node.mode)) {
      throw new FS.ErrnoError(28);
    }
    return node.link;
  } }, stream_ops: { read: function read(stream, buffer, offset, length, position) {
    var contents = stream.node.contents;
    if (position >= stream.node.usedBytes) return 0;
    var size = Math.min(stream.node.usedBytes - position, length);
    assert(size >= 0);
    buffer.set(contents.subarray(position, position + size), offset);
    return size;
  }, write: function write(stream, buffer, offset, length, position, canOwn) {
    assert(buffer.subarray, "FS.write expects a TypedArray");
    if (buffer.buffer === HEAP8.buffer) {
      canOwn = false;
    }
    if (!length) return 0;
    var node = stream.node;
    node.mtime = node.ctime = Date.now();
    if (canOwn) {
      assert(position === 0, "canOwn must imply no weird position inside the file");
      node.contents = buffer.subarray(offset, offset + length);
      node.usedBytes = length;
    } else if (node.usedBytes === 0 && position === 0) {
      node.contents = buffer.slice(offset, offset + length);
      node.usedBytes = length;
    } else {
      MEMFS.expandFileStorage(node, position + length);
      node.contents.set(buffer.subarray(offset, offset + length), position);
      node.usedBytes = Math.max(node.usedBytes, position + length);
    }
    return length;
  }, llseek: function llseek(stream, offset, whence) {
    var position = offset;
    if (whence === 1) {
      position += stream.position;
    } else if (whence === 2) {
      if (FS.isFile(stream.node.mode)) {
        position += stream.node.usedBytes;
      }
    }
    if (position < 0) {
      throw new FS.ErrnoError(28);
    }
    return position;
  }, mmap: function mmap(stream, length, position, prot, flags) {
    if (!FS.isFile(stream.node.mode)) {
      throw new FS.ErrnoError(43);
    }
    var ptr;
    var allocated;
    var contents = stream.node.contents;
    if (!(flags & 2) && contents.buffer === HEAP8.buffer) {
      allocated = false;
      ptr = contents.byteOffset;
    } else {
      allocated = true;
      ptr = mmapAlloc(length);
      if (!ptr) {
        throw new FS.ErrnoError(48);
      }
      if (contents) {
        if (position > 0 || position + length < contents.length) {
          if (contents.subarray) {
            contents = contents.subarray(position, position + length);
          } else {
            contents = Array.prototype.slice.call(contents, position, position + length);
          }
        }
        HEAP8.set(contents, ptr);
      }
    }
    return { ptr, allocated };
  }, msync: function msync(stream, buffer, offset, length, mmapFlags) {
    MEMFS.stream_ops.write(stream, buffer, 0, length, offset, false);
    return 0;
  } } };
  var FS_modeStringToFlags = function FS_modeStringToFlags2(str) {
    if (typeof str != "string") return str;
    var flagModes = { r: 0, "r+": 2, w: 512 | 64 | 1, "w+": 512 | 64 | 2, a: 1024 | 64 | 1, "a+": 1024 | 64 | 2 };
    var flags = flagModes[str];
    if (typeof flags == "undefined") {
      throw new Error("Unknown file open mode: ".concat(str));
    }
    return flags;
  };
  var FS_fileDataToTypedArray = function FS_fileDataToTypedArray2(data) {
    if (typeof data == "string") {
      data = intArrayFromString(data, true);
    }
    if (!data.subarray) {
      data = new Uint8Array(data);
    }
    return data;
  };
  var FS_getMode = function FS_getMode2(canRead, canWrite) {
    var mode = 0;
    if (canRead) mode |= 292 | 73;
    if (canWrite) mode |= 146;
    return mode;
  };
  var strError = function strError2(errno) {
    return UTF8ToString(_strerror(errno));
  };
  var ERRNO_CODES = { EPERM: 63, ENOENT: 44, ESRCH: 71, EINTR: 27, EIO: 29, ENXIO: 60, E2BIG: 1, ENOEXEC: 45, EBADF: 8, ECHILD: 12, EAGAIN: 6, EWOULDBLOCK: 6, ENOMEM: 48, EACCES: 2, EFAULT: 21, ENOTBLK: 105, EBUSY: 10, EEXIST: 20, EXDEV: 75, ENODEV: 43, ENOTDIR: 54, EISDIR: 31, EINVAL: 28, ENFILE: 41, EMFILE: 33, ENOTTY: 59, ETXTBSY: 74, EFBIG: 22, ENOSPC: 51, ESPIPE: 70, EROFS: 69, EMLINK: 34, EPIPE: 64, EDOM: 18, ERANGE: 68, ENOMSG: 49, EIDRM: 24, ECHRNG: 106, EL2NSYNC: 156, EL3HLT: 107, EL3RST: 108, ELNRNG: 109, EUNATCH: 110, ENOCSI: 111, EL2HLT: 112, EDEADLK: 16, ENOLCK: 46, EBADE: 113, EBADR: 114, EXFULL: 115, ENOANO: 104, EBADRQC: 103, EBADSLT: 102, EDEADLOCK: 16, EBFONT: 101, ENOSTR: 100, ENODATA: 116, ETIME: 117, ENOSR: 118, ENONET: 119, ENOPKG: 120, EREMOTE: 121, ENOLINK: 47, EADV: 122, ESRMNT: 123, ECOMM: 124, EPROTO: 65, EMULTIHOP: 36, EDOTDOT: 125, EBADMSG: 9, ENOTUNIQ: 126, EBADFD: 127, EREMCHG: 128, ELIBACC: 129, ELIBBAD: 130, ELIBSCN: 131, ELIBMAX: 132, ELIBEXEC: 133, ENOSYS: 52, ENOTEMPTY: 55, ENAMETOOLONG: 37, ELOOP: 32, EOPNOTSUPP: 138, EPFNOSUPPORT: 139, ECONNRESET: 15, ENOBUFS: 42, EAFNOSUPPORT: 5, EPROTOTYPE: 67, ENOTSOCK: 57, ENOPROTOOPT: 50, ESHUTDOWN: 140, ECONNREFUSED: 14, EADDRINUSE: 3, ECONNABORTED: 13, ENETUNREACH: 40, ENETDOWN: 38, ETIMEDOUT: 73, EHOSTDOWN: 142, EHOSTUNREACH: 23, EINPROGRESS: 26, EALREADY: 7, EDESTADDRREQ: 17, EMSGSIZE: 35, EPROTONOSUPPORT: 66, ESOCKTNOSUPPORT: 137, EADDRNOTAVAIL: 4, ENETRESET: 39, EISCONN: 30, ENOTCONN: 53, ETOOMANYREFS: 141, EUSERS: 136, EDQUOT: 19, ESTALE: 72, ENOTSUP: 138, ENOMEDIUM: 148, EILSEQ: 25, EOVERFLOW: 61, ECANCELED: 11, ENOTRECOVERABLE: 56, EOWNERDEAD: 62, ESTRPIPE: 135 };
  var asyncLoad = (function() {
    var _ref2 = _asyncToGenerator(_regenerator().m(function _callee6(url) {
      var arrayBuffer;
      return _regenerator().w(function(_context6) {
        while (1) switch (_context6.n) {
          case 0:
            _context6.n = 1;
            return readAsync(url);
          case 1:
            arrayBuffer = _context6.v;
            assert(arrayBuffer, 'Loading data file "'.concat(url, '" failed (no arrayBuffer).'));
            return _context6.a(2, new Uint8Array(arrayBuffer));
        }
      }, _callee6);
    }));
    return function asyncLoad2(_x11) {
      return _ref2.apply(this, arguments);
    };
  })();
  var FS_createDataFile = function FS_createDataFile2() {
    return FS.createDataFile.apply(FS, arguments);
  };
  var getUniqueRunDependency = function getUniqueRunDependency2(id) {
    var orig = id;
    while (1) {
      if (!runDependencyTracking[id]) return id;
      id = orig + Math.random();
    }
  };
  var runDependencies = 0;
  var dependenciesFulfilled = null;
  var runDependencyTracking = {};
  var runDependencyWatcher = null;
  var removeRunDependency = function removeRunDependency2(id) {
    var _Module$monitorRunDep;
    runDependencies--;
    (_Module$monitorRunDep = Module["monitorRunDependencies"]) === null || _Module$monitorRunDep === void 0 || _Module$monitorRunDep.call(Module, runDependencies);
    assert(id, "removeRunDependency requires an ID");
    assert(runDependencyTracking[id]);
    delete runDependencyTracking[id];
    if (runDependencies == 0) {
      if (runDependencyWatcher !== null) {
        clearInterval(runDependencyWatcher);
        runDependencyWatcher = null;
      }
      if (dependenciesFulfilled) {
        var callback = dependenciesFulfilled;
        dependenciesFulfilled = null;
        callback();
      }
    }
  };
  var addRunDependency = function addRunDependency2(id) {
    var _Module$monitorRunDep2;
    runDependencies++;
    (_Module$monitorRunDep2 = Module["monitorRunDependencies"]) === null || _Module$monitorRunDep2 === void 0 || _Module$monitorRunDep2.call(Module, runDependencies);
    assert(id, "addRunDependency requires an ID");
    assert(!runDependencyTracking[id]);
    runDependencyTracking[id] = 1;
    if (runDependencyWatcher === null && globalThis.setInterval) {
      runDependencyWatcher = setInterval(function() {
        if (ABORT) {
          clearInterval(runDependencyWatcher);
          runDependencyWatcher = null;
          return;
        }
        var shown = false;
        for (var dep in runDependencyTracking) {
          if (!shown) {
            shown = true;
            err("still waiting on run dependencies:");
          }
          err("dependency: ".concat(dep));
        }
        if (shown) {
          err("(end of list)");
        }
      }, 1e4);
    }
  };
  var preloadPlugins = [];
  var FS_handledByPreloadPlugin = (function() {
    var _ref3 = _asyncToGenerator(_regenerator().m(function _callee7(byteArray, fullname) {
      var _iterator4, _step4, plugin, _t2;
      return _regenerator().w(function(_context7) {
        while (1) switch (_context7.p = _context7.n) {
          case 0:
            if (typeof Browser != "undefined") Browser.init();
            _iterator4 = _createForOfIteratorHelper(preloadPlugins);
            _context7.p = 1;
            _iterator4.s();
          case 2:
            if ((_step4 = _iterator4.n()).done) {
              _context7.n = 4;
              break;
            }
            plugin = _step4.value;
            if (!plugin["canHandle"](fullname)) {
              _context7.n = 3;
              break;
            }
            assert(plugin["handle"].constructor.name === "AsyncFunction", "Filesystem plugin handlers must be async functions (See #24914)");
            return _context7.a(2, plugin["handle"](byteArray, fullname));
          case 3:
            _context7.n = 2;
            break;
          case 4:
            _context7.n = 6;
            break;
          case 5:
            _context7.p = 5;
            _t2 = _context7.v;
            _iterator4.e(_t2);
          case 6:
            _context7.p = 6;
            _iterator4.f();
            return _context7.f(6);
          case 7:
            return _context7.a(2, byteArray);
        }
      }, _callee7, null, [[1, 5, 6, 7]]);
    }));
    return function FS_handledByPreloadPlugin2(_x12, _x13) {
      return _ref3.apply(this, arguments);
    };
  })();
  var FS_preloadFile = (function() {
    var _ref4 = _asyncToGenerator(_regenerator().m(function _callee8(parent, name, url, canRead, canWrite, dontCreateFile, canOwn, preFinish) {
      var fullname, dep, byteArray;
      return _regenerator().w(function(_context8) {
        while (1) switch (_context8.p = _context8.n) {
          case 0:
            fullname = name ? PATH_FS.resolve(PATH.join2(parent, name)) : parent;
            dep = getUniqueRunDependency("cp ".concat(fullname));
            addRunDependency(dep);
            _context8.p = 1;
            byteArray = url;
            if (!(typeof url == "string")) {
              _context8.n = 3;
              break;
            }
            _context8.n = 2;
            return asyncLoad(url);
          case 2:
            byteArray = _context8.v;
          case 3:
            _context8.n = 4;
            return FS_handledByPreloadPlugin(byteArray, fullname);
          case 4:
            byteArray = _context8.v;
            preFinish === null || preFinish === void 0 || preFinish();
            if (!dontCreateFile) {
              FS_createDataFile(parent, name, byteArray, canRead, canWrite, canOwn);
            }
          case 5:
            _context8.p = 5;
            removeRunDependency(dep);
            return _context8.f(5);
          case 6:
            return _context8.a(2);
        }
      }, _callee8, null, [[1, , 5, 6]]);
    }));
    return function FS_preloadFile2(_x14, _x15, _x16, _x17, _x18, _x19, _x20, _x21) {
      return _ref4.apply(this, arguments);
    };
  })();
  var FS_createPreloadedFile = function FS_createPreloadedFile2(parent, name, url, canRead, canWrite, onload, onerror, dontCreateFile, canOwn, preFinish) {
    FS_preloadFile(parent, name, url, canRead, canWrite, dontCreateFile, canOwn, preFinish).then(onload)["catch"](onerror);
  };
  var FS = { root: null, mounts: [], devices: {}, streams: [], nextInode: 1, nameTable: null, currentPath: "/", initialized: false, ignorePermissions: true, filesystems: null, syncFSRequests: 0, ErrnoError: (function(_Error2) {
    "use strict";
    function ErrnoError(errno) {
      var _this2;
      _classCallCheck(this, ErrnoError);
      _this2 = _callSuper(this, ErrnoError, [runtimeInitialized ? strError(errno) : ""]);
      _defineProperty(_this2, "name", "ErrnoError");
      _this2.errno = errno;
      for (var key in ERRNO_CODES) {
        if (ERRNO_CODES[key] === errno) {
          _this2.code = key;
          break;
        }
      }
      return _this2;
    }
    _inherits(ErrnoError, _Error2);
    return _createClass(ErrnoError);
  })(_wrapNativeSuper(Error)), FSStream: (function() {
    "use strict";
    function FSStream() {
      _classCallCheck(this, FSStream);
      _defineProperty(this, "shared", {});
    }
    return _createClass(FSStream, [{ key: "object", get: function get() {
      return this.node;
    }, set: function set(val) {
      this.node = val;
    } }, { key: "isRead", get: function get() {
      return (this.flags & 2097155) !== 1;
    } }, { key: "isWrite", get: function get() {
      return (this.flags & 2097155) !== 0;
    } }, { key: "isAppend", get: function get() {
      return this.flags & 1024;
    } }, { key: "flags", get: function get() {
      return this.shared.flags;
    }, set: function set(val) {
      this.shared.flags = val;
    } }, { key: "position", get: function get() {
      return this.shared.position;
    }, set: function set(val) {
      this.shared.position = val;
    } }]);
  })(), FSNode: (function() {
    "use strict";
    function FSNode(parent, name, mode, rdev) {
      _classCallCheck(this, FSNode);
      _defineProperty(this, "node_ops", {});
      _defineProperty(this, "stream_ops", {});
      _defineProperty(this, "readMode", 292 | 73);
      _defineProperty(this, "writeMode", 146);
      _defineProperty(this, "mounted", null);
      if (!parent) {
        parent = this;
      }
      this.parent = parent;
      this.mount = parent.mount;
      this.id = FS.nextInode++;
      this.name = name;
      this.mode = mode;
      this.rdev = rdev;
      this.atime = this.mtime = this.ctime = Date.now();
    }
    return _createClass(FSNode, [{ key: "read", get: function get() {
      return (this.mode & this.readMode) === this.readMode;
    }, set: function set(val) {
      val ? this.mode |= this.readMode : this.mode &= ~this.readMode;
    } }, { key: "write", get: function get() {
      return (this.mode & this.writeMode) === this.writeMode;
    }, set: function set(val) {
      val ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
    } }, { key: "isFolder", get: function get() {
      return FS.isDir(this.mode);
    } }, { key: "isDevice", get: function get() {
      return FS.isChrdev(this.mode);
    } }]);
  })(), lookupPath: function lookupPath(path) {
    var _opts$follow_mount;
    var opts = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (!path) {
      throw new FS.ErrnoError(44);
    }
    (_opts$follow_mount = opts.follow_mount) !== null && _opts$follow_mount !== void 0 ? _opts$follow_mount : opts.follow_mount = true;
    if (!PATH.isAbs(path)) {
      path = FS.cwd() + "/" + path;
    }
    linkloop: for (var nlinks = 0; nlinks < 40; nlinks++) {
      var parts = path.split("/").filter(function(p) {
        return !!p;
      });
      var current = FS.root;
      var current_path = "/";
      for (var i = 0; i < parts.length; i++) {
        var islast = i === parts.length - 1;
        if (islast && opts.parent) {
          break;
        }
        if (parts[i] === ".") {
          continue;
        }
        if (parts[i] === "..") {
          current_path = PATH.dirname(current_path);
          if (FS.isRoot(current)) {
            path = current_path + "/" + parts.slice(i + 1).join("/");
            nlinks--;
            continue linkloop;
          } else {
            current = current.parent;
          }
          continue;
        }
        current_path = PATH.join2(current_path, parts[i]);
        try {
          current = FS.lookupNode(current, parts[i]);
        } catch (e) {
          if ((e === null || e === void 0 ? void 0 : e.errno) === 44 && islast && opts.noent_okay) {
            return { path: current_path };
          }
          throw e;
        }
        if (FS.isMountpoint(current) && (!islast || opts.follow_mount)) {
          current = current.mounted.root;
        }
        if (FS.isLink(current.mode) && (!islast || opts.follow)) {
          if (!current.node_ops.readlink) {
            throw new FS.ErrnoError(52);
          }
          var link = current.node_ops.readlink(current);
          if (!PATH.isAbs(link)) {
            link = PATH.dirname(current_path) + "/" + link;
          }
          path = link + "/" + parts.slice(i + 1).join("/");
          continue linkloop;
        }
      }
      return { path: current_path, node: current };
    }
    throw new FS.ErrnoError(32);
  }, getPath: function getPath(node) {
    var path;
    while (true) {
      if (FS.isRoot(node)) {
        var mount = node.mount.mountpoint;
        if (!path) return mount;
        return mount[mount.length - 1] !== "/" ? "".concat(mount, "/").concat(path) : mount + path;
      }
      path = path ? "".concat(node.name, "/").concat(path) : node.name;
      node = node.parent;
    }
  }, hashName: function hashName(parentid, name) {
    var hash = 0;
    for (var i = 0; i < name.length; i++) {
      hash = (hash << 5) - hash + name.charCodeAt(i) | 0;
    }
    return (parentid + hash >>> 0) % FS.nameTable.length;
  }, hashAddNode: function hashAddNode(node) {
    var hash = FS.hashName(node.parent.id, node.name);
    node.name_next = FS.nameTable[hash];
    FS.nameTable[hash] = node;
  }, hashRemoveNode: function hashRemoveNode(node) {
    var hash = FS.hashName(node.parent.id, node.name);
    if (FS.nameTable[hash] === node) {
      FS.nameTable[hash] = node.name_next;
    } else {
      var current = FS.nameTable[hash];
      while (current) {
        if (current.name_next === node) {
          current.name_next = node.name_next;
          break;
        }
        current = current.name_next;
      }
    }
  }, lookupNode: function lookupNode(parent, name) {
    var errCode = FS.mayLookup(parent);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    var hash = FS.hashName(parent.id, name);
    for (var node = FS.nameTable[hash]; node; node = node.name_next) {
      var nodeName = node.name;
      if (node.parent.id === parent.id && nodeName === name) {
        return node;
      }
    }
    return FS.lookup(parent, name);
  }, createNode: function createNode(parent, name, mode, rdev) {
    assert(_typeof(parent) == "object");
    var node = new FS.FSNode(parent, name, mode, rdev);
    FS.hashAddNode(node);
    return node;
  }, destroyNode: function destroyNode(node) {
    FS.hashRemoveNode(node);
  }, isRoot: function isRoot(node) {
    return node === node.parent;
  }, isMountpoint: function isMountpoint(node) {
    return !!node.mounted;
  }, isFile: function isFile(mode) {
    return (mode & 61440) === 32768;
  }, isDir: function isDir(mode) {
    return (mode & 61440) === 16384;
  }, isLink: function isLink(mode) {
    return (mode & 61440) === 40960;
  }, isChrdev: function isChrdev(mode) {
    return (mode & 61440) === 8192;
  }, isBlkdev: function isBlkdev(mode) {
    return (mode & 61440) === 24576;
  }, isFIFO: function isFIFO(mode) {
    return (mode & 61440) === 4096;
  }, isSocket: function isSocket(mode) {
    return (mode & 49152) === 49152;
  }, flagsToPermissionString: function flagsToPermissionString(flag) {
    var perms = ["r", "w", "rw"][flag & 3];
    if (flag & 512) {
      perms += "w";
    }
    return perms;
  }, nodePermissions: function nodePermissions(node, perms) {
    if (FS.ignorePermissions) {
      return 0;
    }
    if (perms.includes("r") && !(node.mode & 292)) {
      return 2;
    }
    if (perms.includes("w") && !(node.mode & 146)) {
      return 2;
    }
    if (perms.includes("x") && !(node.mode & 73)) {
      return 2;
    }
    return 0;
  }, mayLookup: function mayLookup(dir) {
    if (!FS.isDir(dir.mode)) return 54;
    var errCode = FS.nodePermissions(dir, "x");
    if (errCode) return errCode;
    if (!dir.node_ops.lookup) return 2;
    return 0;
  }, mayCreate: function mayCreate(dir, name) {
    if (!FS.isDir(dir.mode)) {
      return 54;
    }
    try {
      var node = FS.lookupNode(dir, name);
      return 20;
    } catch (e) {
    }
    return FS.nodePermissions(dir, "wx");
  }, mayDelete: function mayDelete(dir, name, isdir) {
    var node;
    try {
      node = FS.lookupNode(dir, name);
    } catch (e) {
      return e.errno;
    }
    var errCode = FS.nodePermissions(dir, "wx");
    if (errCode) {
      return errCode;
    }
    if (isdir) {
      if (!FS.isDir(node.mode)) {
        return 54;
      }
      if (FS.isRoot(node) || FS.getPath(node) === FS.cwd()) {
        return 10;
      }
    } else if (FS.isDir(node.mode)) {
      return 31;
    }
    return 0;
  }, mayOpen: function mayOpen(node, flags) {
    if (!node) {
      return 44;
    }
    if (FS.isLink(node.mode)) {
      return 32;
    }
    var mode = FS.flagsToPermissionString(flags);
    if (FS.isDir(node.mode)) {
      if (mode !== "r" || flags & (512 | 64)) {
        return 31;
      }
    }
    return FS.nodePermissions(node, mode);
  }, checkOpExists: function checkOpExists(op, err2) {
    if (!op) {
      throw new FS.ErrnoError(err2);
    }
    return op;
  }, MAX_OPEN_FDS: 4096, nextfd: function nextfd() {
    for (var fd = 0; fd <= FS.MAX_OPEN_FDS; fd++) {
      if (!FS.streams[fd]) {
        return fd;
      }
    }
    throw new FS.ErrnoError(33);
  }, getStreamChecked: function getStreamChecked(fd) {
    var stream = FS.getStream(fd);
    if (!stream) {
      throw new FS.ErrnoError(8);
    }
    return stream;
  }, getStream: function getStream(fd) {
    return FS.streams[fd];
  }, createStream: function createStream(stream) {
    var fd = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : -1;
    assert(fd >= -1);
    stream = Object.assign(new FS.FSStream(), stream);
    if (fd == -1) {
      fd = FS.nextfd();
    }
    stream.fd = fd;
    FS.streams[fd] = stream;
    return stream;
  }, closeStream: function closeStream(fd) {
    FS.streams[fd] = null;
  }, dupStream: function dupStream(origStream) {
    var _stream$stream_ops, _stream$stream_ops$du;
    var fd = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : -1;
    var stream = FS.createStream(origStream, fd);
    (_stream$stream_ops = stream.stream_ops) === null || _stream$stream_ops === void 0 || (_stream$stream_ops$du = _stream$stream_ops.dup) === null || _stream$stream_ops$du === void 0 || _stream$stream_ops$du.call(_stream$stream_ops, stream);
    return stream;
  }, doSetAttr: function doSetAttr(stream, node, attr) {
    var setattr = stream === null || stream === void 0 ? void 0 : stream.stream_ops.setattr;
    var arg = setattr ? stream : node;
    setattr !== null && setattr !== void 0 ? setattr : setattr = node.node_ops.setattr;
    FS.checkOpExists(setattr, 63);
    setattr(arg, attr);
  }, chrdev_stream_ops: { open: function open(stream) {
    var _stream$stream_ops$op, _stream$stream_ops2;
    var device = FS.getDevice(stream.node.rdev);
    stream.stream_ops = device.stream_ops;
    (_stream$stream_ops$op = (_stream$stream_ops2 = stream.stream_ops).open) === null || _stream$stream_ops$op === void 0 || _stream$stream_ops$op.call(_stream$stream_ops2, stream);
  }, llseek: function llseek() {
    throw new FS.ErrnoError(70);
  } }, major: function major(dev) {
    return dev >> 8;
  }, minor: function minor(dev) {
    return dev & 255;
  }, makedev: function makedev(ma, mi) {
    return ma << 8 | mi;
  }, registerDevice: function registerDevice(dev, ops) {
    FS.devices[dev] = { stream_ops: ops };
  }, getDevice: function getDevice(dev) {
    return FS.devices[dev];
  }, getMounts: function getMounts(mount) {
    var mounts = [];
    var check = [mount];
    while (check.length) {
      var m = check.pop();
      mounts.push(m);
      check.push.apply(check, _toConsumableArray(m.mounts));
    }
    return mounts;
  }, syncfs: function syncfs(populate, callback) {
    if (typeof populate == "function") {
      callback = populate;
      populate = false;
    }
    FS.syncFSRequests++;
    if (FS.syncFSRequests > 1) {
      err("warning: ".concat(FS.syncFSRequests, " FS.syncfs operations in flight at once, probably just doing extra work"));
    }
    var mounts = FS.getMounts(FS.root.mount);
    var completed = 0;
    function doCallback(errCode) {
      assert(FS.syncFSRequests > 0);
      FS.syncFSRequests--;
      return callback(errCode);
    }
    function done(errCode) {
      if (errCode) {
        if (!done.errored) {
          done.errored = true;
          return doCallback(errCode);
        }
        return;
      }
      if (++completed >= mounts.length) {
        doCallback(null);
      }
    }
    var _iterator5 = _createForOfIteratorHelper(mounts), _step5;
    try {
      for (_iterator5.s(); !(_step5 = _iterator5.n()).done; ) {
        var mount = _step5.value;
        if (mount.type.syncfs) {
          mount.type.syncfs(mount, populate, done);
        } else {
          done(null);
        }
      }
    } catch (err2) {
      _iterator5.e(err2);
    } finally {
      _iterator5.f();
    }
  }, mount: function mount(type, opts, mountpoint) {
    if (typeof type == "string") {
      throw type;
    }
    var root = mountpoint === "/";
    var pseudo = !mountpoint;
    var node;
    if (root && FS.root) {
      throw new FS.ErrnoError(10);
    } else if (!root && !pseudo) {
      var lookup = FS.lookupPath(mountpoint, { follow_mount: false });
      mountpoint = lookup.path;
      node = lookup.node;
      if (FS.isMountpoint(node)) {
        throw new FS.ErrnoError(10);
      }
      if (!FS.isDir(node.mode)) {
        throw new FS.ErrnoError(54);
      }
    }
    var mount2 = { type, opts, mountpoint, mounts: [] };
    var mountRoot = type.mount(mount2);
    mountRoot.mount = mount2;
    mount2.root = mountRoot;
    if (root) {
      FS.root = mountRoot;
    } else if (node) {
      node.mounted = mount2;
      if (node.mount) {
        node.mount.mounts.push(mount2);
      }
    }
    return mountRoot;
  }, unmount: function unmount(mountpoint) {
    var lookup = FS.lookupPath(mountpoint, { follow_mount: false });
    if (!FS.isMountpoint(lookup.node)) {
      throw new FS.ErrnoError(28);
    }
    var node = lookup.node;
    var mount = node.mounted;
    var mounts = FS.getMounts(mount);
    for (var _i4 = 0, _Object$entries = Object.entries(FS.nameTable); _i4 < _Object$entries.length; _i4++) {
      var _Object$entries$_i = _slicedToArray(_Object$entries[_i4], 2), hash = _Object$entries$_i[0], current = _Object$entries$_i[1];
      while (current) {
        var next = current.name_next;
        if (mounts.includes(current.mount)) {
          FS.destroyNode(current);
        }
        current = next;
      }
    }
    node.mounted = null;
    var idx = node.mount.mounts.indexOf(mount);
    assert(idx !== -1);
    node.mount.mounts.splice(idx, 1);
  }, lookup: function lookup(parent, name) {
    return parent.node_ops.lookup(parent, name);
  }, mknod: function mknod(path, mode, dev) {
    var lookup = FS.lookupPath(path, { parent: true });
    var parent = lookup.node;
    var name = PATH.basename(path);
    if (!name) {
      throw new FS.ErrnoError(28);
    }
    if (name === "." || name === "..") {
      throw new FS.ErrnoError(20);
    }
    var errCode = FS.mayCreate(parent, name);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    if (!parent.node_ops.mknod) {
      throw new FS.ErrnoError(63);
    }
    return parent.node_ops.mknod(parent, name, mode, dev);
  }, statfs: function statfs(path) {
    return FS.statfsNode(FS.lookupPath(path, { follow: true }).node);
  }, statfsStream: function statfsStream(stream) {
    return FS.statfsNode(stream.node);
  }, statfsNode: function statfsNode(node) {
    var rtn = { bsize: 4096, frsize: 4096, blocks: 1e6, bfree: 5e5, bavail: 5e5, files: FS.nextInode, ffree: FS.nextInode - 1, fsid: 42, flags: 2, namelen: 255 };
    if (node.node_ops.statfs) {
      Object.assign(rtn, node.node_ops.statfs(node.mount.opts.root));
    }
    return rtn;
  }, create: function create(path) {
    var mode = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 438;
    mode &= 4095;
    mode |= 32768;
    return FS.mknod(path, mode, 0);
  }, mkdir: function mkdir(path) {
    var mode = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 511;
    mode &= 511 | 512;
    mode |= 16384;
    return FS.mknod(path, mode, 0);
  }, mkdirTree: function mkdirTree(path, mode) {
    var dirs = path.split("/");
    var d = "";
    var _iterator6 = _createForOfIteratorHelper(dirs), _step6;
    try {
      for (_iterator6.s(); !(_step6 = _iterator6.n()).done; ) {
        var dir = _step6.value;
        if (!dir) continue;
        if (d || PATH.isAbs(path)) d += "/";
        d += dir;
        try {
          FS.mkdir(d, mode);
        } catch (e) {
          if (e.errno != 20) throw e;
        }
      }
    } catch (err2) {
      _iterator6.e(err2);
    } finally {
      _iterator6.f();
    }
  }, mkdev: function mkdev(path, mode, dev) {
    if (typeof dev == "undefined") {
      dev = mode;
      mode = 438;
    }
    mode |= 8192;
    return FS.mknod(path, mode, dev);
  }, symlink: function symlink(oldpath, newpath) {
    if (!PATH_FS.resolve(oldpath)) {
      throw new FS.ErrnoError(44);
    }
    var lookup = FS.lookupPath(newpath, { parent: true });
    var parent = lookup.node;
    if (!parent) {
      throw new FS.ErrnoError(44);
    }
    var newname = PATH.basename(newpath);
    var errCode = FS.mayCreate(parent, newname);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    if (!parent.node_ops.symlink) {
      throw new FS.ErrnoError(63);
    }
    return parent.node_ops.symlink(parent, newname, oldpath);
  }, rename: function rename(old_path, new_path) {
    var old_dirname = PATH.dirname(old_path);
    var new_dirname = PATH.dirname(new_path);
    var old_name = PATH.basename(old_path);
    var new_name = PATH.basename(new_path);
    var lookup, old_dir, new_dir;
    lookup = FS.lookupPath(old_path, { parent: true });
    old_dir = lookup.node;
    lookup = FS.lookupPath(new_path, { parent: true });
    new_dir = lookup.node;
    if (!old_dir || !new_dir) throw new FS.ErrnoError(44);
    if (old_dir.mount !== new_dir.mount) {
      throw new FS.ErrnoError(75);
    }
    var old_node = FS.lookupNode(old_dir, old_name);
    var relative = PATH_FS.relative(old_path, new_dirname);
    if (relative.charAt(0) !== ".") {
      throw new FS.ErrnoError(28);
    }
    relative = PATH_FS.relative(new_path, old_dirname);
    if (relative.charAt(0) !== ".") {
      throw new FS.ErrnoError(55);
    }
    var new_node;
    try {
      new_node = FS.lookupNode(new_dir, new_name);
    } catch (e) {
    }
    if (old_node === new_node) {
      return;
    }
    var isdir = FS.isDir(old_node.mode);
    var errCode = FS.mayDelete(old_dir, old_name, isdir);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    errCode = new_node ? FS.mayDelete(new_dir, new_name, isdir) : FS.mayCreate(new_dir, new_name);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    if (!old_dir.node_ops.rename) {
      throw new FS.ErrnoError(63);
    }
    if (FS.isMountpoint(old_node) || new_node && FS.isMountpoint(new_node)) {
      throw new FS.ErrnoError(10);
    }
    if (new_dir !== old_dir) {
      errCode = FS.nodePermissions(old_dir, "w");
      if (errCode) {
        throw new FS.ErrnoError(errCode);
      }
    }
    FS.hashRemoveNode(old_node);
    try {
      old_dir.node_ops.rename(old_node, new_dir, new_name);
      old_node.parent = new_dir;
    } catch (e) {
      throw e;
    } finally {
      FS.hashAddNode(old_node);
    }
  }, rmdir: function rmdir(path) {
    var lookup = FS.lookupPath(path, { parent: true });
    var parent = lookup.node;
    var name = PATH.basename(path);
    var node = FS.lookupNode(parent, name);
    var errCode = FS.mayDelete(parent, name, true);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    if (!parent.node_ops.rmdir) {
      throw new FS.ErrnoError(63);
    }
    if (FS.isMountpoint(node)) {
      throw new FS.ErrnoError(10);
    }
    parent.node_ops.rmdir(parent, name);
    FS.destroyNode(node);
  }, readdir: function readdir(path) {
    var lookup = FS.lookupPath(path, { follow: true });
    var node = lookup.node;
    var readdir2 = FS.checkOpExists(node.node_ops.readdir, 54);
    return readdir2(node);
  }, unlink: function unlink(path) {
    var lookup = FS.lookupPath(path, { parent: true });
    var parent = lookup.node;
    if (!parent) {
      throw new FS.ErrnoError(44);
    }
    var name = PATH.basename(path);
    var node = FS.lookupNode(parent, name);
    var errCode = FS.mayDelete(parent, name, false);
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    if (!parent.node_ops.unlink) {
      throw new FS.ErrnoError(63);
    }
    if (FS.isMountpoint(node)) {
      throw new FS.ErrnoError(10);
    }
    parent.node_ops.unlink(parent, name);
    FS.destroyNode(node);
  }, readlink: function readlink(path) {
    var lookup = FS.lookupPath(path);
    var link = lookup.node;
    if (!link) {
      throw new FS.ErrnoError(44);
    }
    if (!link.node_ops.readlink) {
      throw new FS.ErrnoError(28);
    }
    return link.node_ops.readlink(link);
  }, stat: function stat(path, dontFollow) {
    var lookup = FS.lookupPath(path, { follow: !dontFollow });
    var node = lookup.node;
    var getattr = FS.checkOpExists(node.node_ops.getattr, 63);
    return getattr(node);
  }, fstat: function fstat(fd) {
    var stream = FS.getStreamChecked(fd);
    var node = stream.node;
    var getattr = stream.stream_ops.getattr;
    var arg = getattr ? stream : node;
    getattr !== null && getattr !== void 0 ? getattr : getattr = node.node_ops.getattr;
    FS.checkOpExists(getattr, 63);
    return getattr(arg);
  }, lstat: function lstat(path) {
    return FS.stat(path, true);
  }, doChmod: function doChmod(stream, node, mode, dontFollow) {
    FS.doSetAttr(stream, node, { mode: mode & 4095 | node.mode & ~4095, ctime: Date.now(), dontFollow });
  }, chmod: function chmod(path, mode, dontFollow) {
    var node;
    if (typeof path == "string") {
      var lookup = FS.lookupPath(path, { follow: !dontFollow });
      node = lookup.node;
    } else {
      node = path;
    }
    FS.doChmod(null, node, mode, dontFollow);
  }, lchmod: function lchmod(path, mode) {
    FS.chmod(path, mode, true);
  }, fchmod: function fchmod(fd, mode) {
    var stream = FS.getStreamChecked(fd);
    FS.doChmod(stream, stream.node, mode, false);
  }, doChown: function doChown(stream, node, dontFollow) {
    FS.doSetAttr(stream, node, { timestamp: Date.now(), dontFollow });
  }, chown: function chown(path, uid, gid, dontFollow) {
    var node;
    if (typeof path == "string") {
      var lookup = FS.lookupPath(path, { follow: !dontFollow });
      node = lookup.node;
    } else {
      node = path;
    }
    FS.doChown(null, node, dontFollow);
  }, lchown: function lchown(path, uid, gid) {
    FS.chown(path, uid, gid, true);
  }, fchown: function fchown(fd, uid, gid) {
    var stream = FS.getStreamChecked(fd);
    FS.doChown(stream, stream.node, false);
  }, doTruncate: function doTruncate(stream, node, len) {
    if (FS.isDir(node.mode)) {
      throw new FS.ErrnoError(31);
    }
    if (!FS.isFile(node.mode)) {
      throw new FS.ErrnoError(28);
    }
    var errCode = FS.nodePermissions(node, "w");
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    FS.doSetAttr(stream, node, { size: len, timestamp: Date.now() });
  }, truncate: function truncate(path, len) {
    if (len < 0) {
      throw new FS.ErrnoError(28);
    }
    var node;
    if (typeof path == "string") {
      var lookup = FS.lookupPath(path, { follow: true });
      node = lookup.node;
    } else {
      node = path;
    }
    FS.doTruncate(null, node, len);
  }, ftruncate: function ftruncate(fd, len) {
    var stream = FS.getStreamChecked(fd);
    if (len < 0 || (stream.flags & 2097155) === 0) {
      throw new FS.ErrnoError(28);
    }
    FS.doTruncate(stream, stream.node, len);
  }, utime: function utime(path, atime, mtime) {
    var lookup = FS.lookupPath(path, { follow: true });
    var node = lookup.node;
    var setattr = FS.checkOpExists(node.node_ops.setattr, 63);
    setattr(node, { atime, mtime });
  }, open: function open(path, flags) {
    var mode = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 438;
    if (path === "") {
      throw new FS.ErrnoError(44);
    }
    flags = FS_modeStringToFlags(flags);
    if (flags & 64) {
      mode = mode & 4095 | 32768;
    } else {
      mode = 0;
    }
    var node;
    var isDirPath;
    if (_typeof(path) == "object") {
      node = path;
    } else {
      isDirPath = path.endsWith("/");
      var lookup = FS.lookupPath(path, { follow: !(flags & 131072), noent_okay: true });
      node = lookup.node;
      path = lookup.path;
    }
    var created = false;
    if (flags & 64) {
      if (node) {
        if (flags & 128) {
          throw new FS.ErrnoError(20);
        }
      } else if (isDirPath) {
        throw new FS.ErrnoError(31);
      } else {
        node = FS.mknod(path, mode | 511, 0);
        created = true;
      }
    }
    if (!node) {
      throw new FS.ErrnoError(44);
    }
    if (FS.isChrdev(node.mode)) {
      flags &= ~512;
    }
    if (flags & 65536 && !FS.isDir(node.mode)) {
      throw new FS.ErrnoError(54);
    }
    if (!created) {
      var errCode = FS.mayOpen(node, flags);
      if (errCode) {
        throw new FS.ErrnoError(errCode);
      }
    }
    if (flags & 512 && !created) {
      FS.truncate(node, 0);
    }
    flags &= ~(128 | 512 | 131072);
    var stream = FS.createStream({ node, path: FS.getPath(node), flags, seekable: true, position: 0, stream_ops: node.stream_ops, ungotten: [], error: false });
    if (stream.stream_ops.open) {
      stream.stream_ops.open(stream);
    }
    if (created) {
      FS.chmod(node, mode & 511);
    }
    return stream;
  }, close: function close(stream) {
    if (FS.isClosed(stream)) {
      throw new FS.ErrnoError(8);
    }
    if (stream.getdents) stream.getdents = null;
    try {
      if (stream.stream_ops.close) {
        stream.stream_ops.close(stream);
      }
    } catch (e) {
      throw e;
    } finally {
      FS.closeStream(stream.fd);
    }
    stream.fd = null;
  }, isClosed: function isClosed(stream) {
    return stream.fd === null;
  }, llseek: function llseek(stream, offset, whence) {
    if (FS.isClosed(stream)) {
      throw new FS.ErrnoError(8);
    }
    if (!stream.seekable || !stream.stream_ops.llseek) {
      throw new FS.ErrnoError(70);
    }
    if (whence != 0 && whence != 1 && whence != 2) {
      throw new FS.ErrnoError(28);
    }
    stream.position = stream.stream_ops.llseek(stream, offset, whence);
    stream.ungotten = [];
    return stream.position;
  }, read: function read(stream, buffer, offset, length, position) {
    assert(offset >= 0);
    if (length < 0 || position < 0) {
      throw new FS.ErrnoError(28);
    }
    if (FS.isClosed(stream)) {
      throw new FS.ErrnoError(8);
    }
    if ((stream.flags & 2097155) === 1) {
      throw new FS.ErrnoError(8);
    }
    if (FS.isDir(stream.node.mode)) {
      throw new FS.ErrnoError(31);
    }
    if (!stream.stream_ops.read) {
      throw new FS.ErrnoError(28);
    }
    var seeking = typeof position != "undefined";
    if (!seeking) {
      position = stream.position;
    } else if (!stream.seekable) {
      throw new FS.ErrnoError(70);
    }
    var bytesRead = stream.stream_ops.read(stream, buffer, offset, length, position);
    if (!seeking) stream.position += bytesRead;
    return bytesRead;
  }, write: function write(stream, buffer, offset, length, position, canOwn) {
    assert(offset >= 0);
    assert(buffer.subarray, "FS.write expects a TypedArray");
    if (length < 0 || position < 0) {
      throw new FS.ErrnoError(28);
    }
    if (FS.isClosed(stream)) {
      throw new FS.ErrnoError(8);
    }
    if ((stream.flags & 2097155) === 0) {
      throw new FS.ErrnoError(8);
    }
    if (FS.isDir(stream.node.mode)) {
      throw new FS.ErrnoError(31);
    }
    if (!stream.stream_ops.write) {
      throw new FS.ErrnoError(28);
    }
    if (stream.seekable && stream.flags & 1024) {
      FS.llseek(stream, 0, 2);
    }
    var seeking = typeof position != "undefined";
    if (!seeking) {
      position = stream.position;
    } else if (!stream.seekable) {
      throw new FS.ErrnoError(70);
    }
    var bytesWritten = stream.stream_ops.write(stream, buffer, offset, length, position, canOwn);
    if (!seeking) stream.position += bytesWritten;
    return bytesWritten;
  }, mmap: function mmap(stream, length, position, prot, flags) {
    if ((prot & 2) !== 0 && (flags & 2) === 0 && (stream.flags & 2097155) !== 2) {
      throw new FS.ErrnoError(2);
    }
    if ((stream.flags & 2097155) === 1) {
      throw new FS.ErrnoError(2);
    }
    if (!stream.stream_ops.mmap) {
      throw new FS.ErrnoError(43);
    }
    if (!length) {
      throw new FS.ErrnoError(28);
    }
    return stream.stream_ops.mmap(stream, length, position, prot, flags);
  }, msync: function msync(stream, buffer, offset, length, mmapFlags) {
    assert(offset >= 0);
    if (!stream.stream_ops.msync) {
      return 0;
    }
    return stream.stream_ops.msync(stream, buffer, offset, length, mmapFlags);
  }, ioctl: function ioctl(stream, cmd, arg) {
    if (!stream.stream_ops.ioctl) {
      throw new FS.ErrnoError(59);
    }
    return stream.stream_ops.ioctl(stream, cmd, arg);
  }, readFile: function readFile(path) {
    var opts = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    opts.flags = opts.flags || 0;
    opts.encoding = opts.encoding || "binary";
    if (opts.encoding !== "utf8" && opts.encoding !== "binary") {
      abort('Invalid encoding type "'.concat(opts.encoding, '"'));
    }
    var stream = FS.open(path, opts.flags);
    var stat = FS.stat(path);
    var length = stat.size;
    var buf = new Uint8Array(length);
    FS.read(stream, buf, 0, length, 0);
    if (opts.encoding === "utf8") {
      buf = UTF8ArrayToString(buf);
    }
    FS.close(stream);
    return buf;
  }, writeFile: function writeFile(path, data) {
    var opts = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    opts.flags = opts.flags || 577;
    var stream = FS.open(path, opts.flags, opts.mode);
    data = FS_fileDataToTypedArray(data);
    FS.write(stream, data, 0, data.byteLength, void 0, opts.canOwn);
    FS.close(stream);
  }, cwd: function cwd() {
    return FS.currentPath;
  }, chdir: function chdir(path) {
    var lookup = FS.lookupPath(path, { follow: true });
    if (lookup.node === null) {
      throw new FS.ErrnoError(44);
    }
    if (!FS.isDir(lookup.node.mode)) {
      throw new FS.ErrnoError(54);
    }
    var errCode = FS.nodePermissions(lookup.node, "x");
    if (errCode) {
      throw new FS.ErrnoError(errCode);
    }
    FS.currentPath = lookup.path;
  }, createDefaultDirectories: function createDefaultDirectories() {
    FS.mkdir("/tmp");
    FS.mkdir("/home");
    FS.mkdir("/home/web_user");
  }, createDefaultDevices: function createDefaultDevices() {
    FS.mkdir("/dev");
    FS.registerDevice(FS.makedev(1, 3), { read: function read() {
      return 0;
    }, write: function write(stream, buffer, offset, length, pos) {
      return length;
    }, llseek: function llseek() {
      return 0;
    } });
    FS.mkdev("/dev/null", FS.makedev(1, 3));
    TTY.register(FS.makedev(5, 0), TTY.default_tty_ops);
    TTY.register(FS.makedev(6, 0), TTY.default_tty1_ops);
    FS.mkdev("/dev/tty", FS.makedev(5, 0));
    FS.mkdev("/dev/tty1", FS.makedev(6, 0));
    var randomBuffer = new Uint8Array(1024), randomLeft = 0;
    var randomByte = function randomByte2() {
      if (randomLeft === 0) {
        _randomFill(randomBuffer);
        randomLeft = randomBuffer.byteLength;
      }
      return randomBuffer[--randomLeft];
    };
    FS.createDevice("/dev", "random", randomByte);
    FS.createDevice("/dev", "urandom", randomByte);
    FS.mkdir("/dev/shm");
    FS.mkdir("/dev/shm/tmp");
  }, createSpecialDirectories: function createSpecialDirectories() {
    FS.mkdir("/proc");
    var proc_self = FS.mkdir("/proc/self");
    FS.mkdir("/proc/self/fd");
    FS.mount({ mount: function mount() {
      var node = FS.createNode(proc_self, "fd", 16895, 73);
      node.stream_ops = { llseek: MEMFS.stream_ops.llseek };
      node.node_ops = { lookup: function lookup(parent, name) {
        var fd = +name;
        var stream = FS.getStreamChecked(fd);
        var ret = { parent: null, mount: { mountpoint: "fake" }, node_ops: { readlink: function readlink() {
          return stream.path;
        } }, id: fd + 1 };
        ret.parent = ret;
        return ret;
      }, readdir: function readdir() {
        return Array.from(FS.streams.entries()).filter(function(_ref5) {
          var _ref6 = _slicedToArray(_ref5, 2), k = _ref6[0], v = _ref6[1];
          return v;
        }).map(function(_ref7) {
          var _ref8 = _slicedToArray(_ref7, 2), k = _ref8[0], v = _ref8[1];
          return k.toString();
        });
      } };
      return node;
    } }, {}, "/proc/self/fd");
  }, createStandardStreams: function createStandardStreams(input, output, error) {
    if (input) {
      FS.createDevice("/dev", "stdin", input);
    } else {
      FS.symlink("/dev/tty", "/dev/stdin");
    }
    if (output) {
      FS.createDevice("/dev", "stdout", null, output);
    } else {
      FS.symlink("/dev/tty", "/dev/stdout");
    }
    if (error) {
      FS.createDevice("/dev", "stderr", null, error);
    } else {
      FS.symlink("/dev/tty1", "/dev/stderr");
    }
    var stdin = FS.open("/dev/stdin", 0);
    var stdout = FS.open("/dev/stdout", 1);
    var stderr = FS.open("/dev/stderr", 1);
    assert(stdin.fd === 0, "invalid handle for stdin (".concat(stdin.fd, ")"));
    assert(stdout.fd === 1, "invalid handle for stdout (".concat(stdout.fd, ")"));
    assert(stderr.fd === 2, "invalid handle for stderr (".concat(stderr.fd, ")"));
  }, staticInit: function staticInit() {
    FS.nameTable = new Array(4096);
    FS.mount(MEMFS, {}, "/");
    FS.createDefaultDirectories();
    FS.createDefaultDevices();
    FS.createSpecialDirectories();
    FS.filesystems = { MEMFS };
  }, init: function init(input, output, error) {
    assert(!FS.initialized, "FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)");
    FS.initialized = true;
    input !== null && input !== void 0 ? input : input = Module["stdin"];
    output !== null && output !== void 0 ? output : output = Module["stdout"];
    error !== null && error !== void 0 ? error : error = Module["stderr"];
    FS.createStandardStreams(input, output, error);
  }, quit: function quit() {
    FS.initialized = false;
    _fflush(0);
    var _iterator7 = _createForOfIteratorHelper(FS.streams), _step7;
    try {
      for (_iterator7.s(); !(_step7 = _iterator7.n()).done; ) {
        var stream = _step7.value;
        if (stream) {
          FS.close(stream);
        }
      }
    } catch (err2) {
      _iterator7.e(err2);
    } finally {
      _iterator7.f();
    }
  }, findObject: function findObject(path, dontResolveLastLink) {
    var ret = FS.analyzePath(path, dontResolveLastLink);
    if (!ret.exists) {
      return null;
    }
    return ret.object;
  }, analyzePath: function analyzePath(path, dontResolveLastLink) {
    try {
      var lookup = FS.lookupPath(path, { follow: !dontResolveLastLink });
      path = lookup.path;
    } catch (e) {
    }
    var ret = { isRoot: false, exists: false, error: 0, name: null, path: null, object: null, parentExists: false, parentPath: null, parentObject: null };
    try {
      var lookup = FS.lookupPath(path, { parent: true });
      ret.parentExists = true;
      ret.parentPath = lookup.path;
      ret.parentObject = lookup.node;
      ret.name = PATH.basename(path);
      lookup = FS.lookupPath(path, { follow: !dontResolveLastLink });
      ret.exists = true;
      ret.path = lookup.path;
      ret.object = lookup.node;
      ret.name = lookup.node.name;
      ret.isRoot = lookup.path === "/";
    } catch (e) {
      ret.error = e.errno;
    }
    return ret;
  }, createPath: function createPath(parent, path, canRead, canWrite) {
    parent = typeof parent == "string" ? parent : FS.getPath(parent);
    var parts = path.split("/").reverse();
    while (parts.length) {
      var part = parts.pop();
      if (!part) continue;
      var current = PATH.join2(parent, part);
      try {
        FS.mkdir(current);
      } catch (e) {
        if (e.errno != 20) throw e;
      }
      parent = current;
    }
    return current;
  }, createFile: function createFile(parent, name, properties, canRead, canWrite) {
    var path = PATH.join2(typeof parent == "string" ? parent : FS.getPath(parent), name);
    var mode = FS_getMode(canRead, canWrite);
    return FS.create(path, mode);
  }, createDataFile: function createDataFile(parent, name, data, canRead, canWrite, canOwn) {
    var path = name;
    if (parent) {
      parent = typeof parent == "string" ? parent : FS.getPath(parent);
      path = name ? PATH.join2(parent, name) : parent;
    }
    var mode = FS_getMode(canRead, canWrite);
    var node = FS.create(path, mode);
    if (data) {
      data = FS_fileDataToTypedArray(data);
      FS.chmod(node, mode | 146);
      var stream = FS.open(node, 577);
      FS.write(stream, data, 0, data.length, 0, canOwn);
      FS.close(stream);
      FS.chmod(node, mode);
    }
  }, createDevice: function createDevice(parent, name, input, output) {
    var _FS$createDevice, _FS$createDevice$majo;
    var path = PATH.join2(typeof parent == "string" ? parent : FS.getPath(parent), name);
    var mode = FS_getMode(!!input, !!output);
    (_FS$createDevice$majo = (_FS$createDevice = FS.createDevice).major) !== null && _FS$createDevice$majo !== void 0 ? _FS$createDevice$majo : _FS$createDevice.major = 64;
    var dev = FS.makedev(FS.createDevice.major++, 0);
    FS.registerDevice(dev, { open: function open(stream) {
      stream.seekable = false;
    }, close: function close(stream) {
      var _output$buffer;
      if (output !== null && output !== void 0 && (_output$buffer = output.buffer) !== null && _output$buffer !== void 0 && _output$buffer.length) {
        output(10);
      }
    }, read: function read(stream, buffer, offset, length, pos) {
      var bytesRead = 0;
      for (var i = 0; i < length; i++) {
        var result;
        try {
          result = input();
        } catch (e) {
          throw new FS.ErrnoError(29);
        }
        if (result === void 0 && bytesRead === 0) {
          throw new FS.ErrnoError(6);
        }
        if (result === null || result === void 0) break;
        bytesRead++;
        buffer[offset + i] = result;
      }
      if (bytesRead) {
        stream.node.atime = Date.now();
      }
      return bytesRead;
    }, write: function write(stream, buffer, offset, length, pos) {
      for (var i = 0; i < length; i++) {
        try {
          output(buffer[offset + i]);
        } catch (e) {
          throw new FS.ErrnoError(29);
        }
      }
      if (length) {
        stream.node.mtime = stream.node.ctime = Date.now();
      }
      return i;
    } });
    return FS.mkdev(path, mode, dev);
  }, forceLoadFile: function forceLoadFile(obj) {
    if (obj.isDevice || obj.isFolder || obj.link || obj.contents) return true;
    if (globalThis.XMLHttpRequest) {
      abort("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
    } else {
      try {
        obj.contents = readBinary(obj.url);
      } catch (e) {
        throw new FS.ErrnoError(29);
      }
    }
  }, createLazyFile: function createLazyFile(parent, name, url, canRead, canWrite) {
    var LazyUint8Array = (function() {
      "use strict";
      function LazyUint8Array2() {
        _classCallCheck(this, LazyUint8Array2);
        _defineProperty(this, "lengthKnown", false);
        _defineProperty(this, "chunks", []);
      }
      return _createClass(LazyUint8Array2, [{ key: "get", value: function get(idx) {
        if (idx > this.length - 1 || idx < 0) {
          return void 0;
        }
        var chunkOffset = idx % this.chunkSize;
        var chunkNum = idx / this.chunkSize | 0;
        return this.getter(chunkNum)[chunkOffset];
      } }, { key: "setDataGetter", value: function setDataGetter(getter) {
        this.getter = getter;
      } }, { key: "cacheLength", value: function cacheLength() {
        var xhr = new XMLHttpRequest();
        xhr.open("HEAD", url, false);
        xhr.send(null);
        if (!(xhr.status >= 200 && xhr.status < 300 || xhr.status === 304)) abort("Couldn't load " + url + ". Status: " + xhr.status);
        var datalength = Number(xhr.getResponseHeader("Content-length"));
        var header;
        var hasByteServing = (header = xhr.getResponseHeader("Accept-Ranges")) && header === "bytes";
        var usesGzip = (header = xhr.getResponseHeader("Content-Encoding")) && header === "gzip";
        var chunkSize = 1024 * 1024;
        if (!hasByteServing) chunkSize = datalength;
        var doXHR = function doXHR2(from, to) {
          if (from > to) abort("invalid range (" + from + ", " + to + ") or no bytes requested!");
          if (to > datalength - 1) abort("only " + datalength + " bytes available! programmer error!");
          var xhr2 = new XMLHttpRequest();
          xhr2.open("GET", url, false);
          if (datalength !== chunkSize) xhr2.setRequestHeader("Range", "bytes=" + from + "-" + to);
          xhr2.responseType = "arraybuffer";
          if (xhr2.overrideMimeType) {
            xhr2.overrideMimeType("text/plain; charset=x-user-defined");
          }
          xhr2.send(null);
          if (!(xhr2.status >= 200 && xhr2.status < 300 || xhr2.status === 304)) abort("Couldn't load " + url + ". Status: " + xhr2.status);
          if (xhr2.response !== void 0) {
            return new Uint8Array(xhr2.response || []);
          }
          return intArrayFromString(xhr2.responseText || "", true);
        };
        var lazyArray2 = this;
        lazyArray2.setDataGetter(function(chunkNum) {
          var start = chunkNum * chunkSize;
          var end = (chunkNum + 1) * chunkSize - 1;
          end = Math.min(end, datalength - 1);
          if (typeof lazyArray2.chunks[chunkNum] == "undefined") {
            lazyArray2.chunks[chunkNum] = doXHR(start, end);
          }
          if (typeof lazyArray2.chunks[chunkNum] == "undefined") abort("doXHR failed!");
          return lazyArray2.chunks[chunkNum];
        });
        if (usesGzip || !datalength) {
          chunkSize = datalength = 1;
          datalength = this.getter(0).length;
          chunkSize = datalength;
          out("LazyFiles on gzip forces download of the whole file when length is accessed");
        }
        this._length = datalength;
        this._chunkSize = chunkSize;
        this.lengthKnown = true;
      } }, { key: "length", get: function get() {
        if (!this.lengthKnown) {
          this.cacheLength();
        }
        return this._length;
      } }, { key: "chunkSize", get: function get() {
        if (!this.lengthKnown) {
          this.cacheLength();
        }
        return this._chunkSize;
      } }]);
    })();
    if (globalThis.XMLHttpRequest) {
      if (!ENVIRONMENT_IS_WORKER) abort("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
      var lazyArray = new LazyUint8Array();
      var properties = { isDevice: false, contents: lazyArray };
    } else {
      var properties = { isDevice: false, url };
    }
    var node = FS.createFile(parent, name, properties, canRead, canWrite);
    if (properties.contents) {
      node.contents = properties.contents;
    } else if (properties.url) {
      node.contents = null;
      node.url = properties.url;
    }
    Object.defineProperties(node, { usedBytes: { get: function get() {
      return this.contents.length;
    } } });
    var stream_ops = {};
    var _loop = function _loop2() {
      var _Object$entries2$_i = _slicedToArray(_Object$entries2[_i5], 2), key = _Object$entries2$_i[0], fn = _Object$entries2$_i[1];
      stream_ops[key] = function() {
        FS.forceLoadFile(node);
        return fn.apply(void 0, arguments);
      };
    };
    for (var _i5 = 0, _Object$entries2 = Object.entries(node.stream_ops); _i5 < _Object$entries2.length; _i5++) {
      _loop();
    }
    function writeChunks(stream, buffer, offset, length, position) {
      var contents = stream.node.contents;
      if (position >= contents.length) return 0;
      var size = Math.min(contents.length - position, length);
      assert(size >= 0);
      if (contents.slice) {
        for (var i = 0; i < size; i++) {
          buffer[offset + i] = contents[position + i];
        }
      } else {
        for (var i = 0; i < size; i++) {
          buffer[offset + i] = contents.get(position + i);
        }
      }
      return size;
    }
    stream_ops.read = function(stream, buffer, offset, length, position) {
      FS.forceLoadFile(node);
      return writeChunks(stream, buffer, offset, length, position);
    };
    stream_ops.mmap = function(stream, length, position, prot, flags) {
      FS.forceLoadFile(node);
      var ptr = mmapAlloc(length);
      if (!ptr) {
        throw new FS.ErrnoError(48);
      }
      writeChunks(stream, HEAP8, ptr, length, position);
      return { ptr, allocated: true };
    };
    node.stream_ops = stream_ops;
    return node;
  } };
  var SYSCALLS = { calculateAt: function calculateAt(dirfd, path, allowEmpty) {
    if (PATH.isAbs(path)) {
      return path;
    }
    var dir;
    if (dirfd === -100) {
      dir = FS.cwd();
    } else {
      var dirstream = SYSCALLS.getStreamFromFD(dirfd);
      dir = dirstream.path;
    }
    if (path.length == 0) {
      if (!allowEmpty) {
        throw new FS.ErrnoError(44);
      }
      return dir;
    }
    return dir + "/" + path;
  }, writeStat: function writeStat(buf, stat) {
    HEAPU32[buf >> 2] = stat.dev;
    checkInt32(stat.dev);
    HEAPU32[buf + 4 >> 2] = stat.mode;
    checkInt32(stat.mode);
    HEAPU32[buf + 8 >> 2] = stat.nlink;
    checkInt32(stat.nlink);
    HEAPU32[buf + 12 >> 2] = stat.uid;
    checkInt32(stat.uid);
    HEAPU32[buf + 16 >> 2] = stat.gid;
    checkInt32(stat.gid);
    HEAPU32[buf + 20 >> 2] = stat.rdev;
    checkInt32(stat.rdev);
    tempI64 = [stat.size >>> 0, (tempDouble = stat.size, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 24 >> 2] = tempI64[0], HEAP32[buf + 28 >> 2] = tempI64[1];
    checkInt64(stat.size);
    HEAP32[buf + 32 >> 2] = 4096;
    checkInt32(4096);
    HEAP32[buf + 36 >> 2] = stat.blocks;
    checkInt32(stat.blocks);
    var atime = stat.atime.getTime();
    var mtime = stat.mtime.getTime();
    var ctime = stat.ctime.getTime();
    tempI64 = [Math.floor(atime / 1e3) >>> 0, (tempDouble = Math.floor(atime / 1e3), +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 40 >> 2] = tempI64[0], HEAP32[buf + 44 >> 2] = tempI64[1];
    checkInt64(Math.floor(atime / 1e3));
    HEAPU32[buf + 48 >> 2] = atime % 1e3 * 1e3 * 1e3;
    checkInt32(atime % 1e3 * 1e3 * 1e3);
    tempI64 = [Math.floor(mtime / 1e3) >>> 0, (tempDouble = Math.floor(mtime / 1e3), +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 56 >> 2] = tempI64[0], HEAP32[buf + 60 >> 2] = tempI64[1];
    checkInt64(Math.floor(mtime / 1e3));
    HEAPU32[buf + 64 >> 2] = mtime % 1e3 * 1e3 * 1e3;
    checkInt32(mtime % 1e3 * 1e3 * 1e3);
    tempI64 = [Math.floor(ctime / 1e3) >>> 0, (tempDouble = Math.floor(ctime / 1e3), +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 72 >> 2] = tempI64[0], HEAP32[buf + 76 >> 2] = tempI64[1];
    checkInt64(Math.floor(ctime / 1e3));
    HEAPU32[buf + 80 >> 2] = ctime % 1e3 * 1e3 * 1e3;
    checkInt32(ctime % 1e3 * 1e3 * 1e3);
    tempI64 = [stat.ino >>> 0, (tempDouble = stat.ino, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 88 >> 2] = tempI64[0], HEAP32[buf + 92 >> 2] = tempI64[1];
    checkInt64(stat.ino);
    return 0;
  }, writeStatFs: function writeStatFs(buf, stats) {
    HEAPU32[buf + 4 >> 2] = stats.bsize;
    checkInt32(stats.bsize);
    HEAPU32[buf + 60 >> 2] = stats.bsize;
    checkInt32(stats.bsize);
    tempI64 = [stats.blocks >>> 0, (tempDouble = stats.blocks, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 8 >> 2] = tempI64[0], HEAP32[buf + 12 >> 2] = tempI64[1];
    checkInt64(stats.blocks);
    tempI64 = [stats.bfree >>> 0, (tempDouble = stats.bfree, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 16 >> 2] = tempI64[0], HEAP32[buf + 20 >> 2] = tempI64[1];
    checkInt64(stats.bfree);
    tempI64 = [stats.bavail >>> 0, (tempDouble = stats.bavail, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 24 >> 2] = tempI64[0], HEAP32[buf + 28 >> 2] = tempI64[1];
    checkInt64(stats.bavail);
    tempI64 = [stats.files >>> 0, (tempDouble = stats.files, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 32 >> 2] = tempI64[0], HEAP32[buf + 36 >> 2] = tempI64[1];
    checkInt64(stats.files);
    tempI64 = [stats.ffree >>> 0, (tempDouble = stats.ffree, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[buf + 40 >> 2] = tempI64[0], HEAP32[buf + 44 >> 2] = tempI64[1];
    checkInt64(stats.ffree);
    HEAPU32[buf + 48 >> 2] = stats.fsid;
    checkInt32(stats.fsid);
    HEAPU32[buf + 64 >> 2] = stats.flags;
    checkInt32(stats.flags);
    HEAPU32[buf + 56 >> 2] = stats.namelen;
    checkInt32(stats.namelen);
  }, doMsync: function doMsync(addr, stream, len, flags, offset) {
    if (!FS.isFile(stream.node.mode)) {
      throw new FS.ErrnoError(43);
    }
    if (flags & 2) {
      return 0;
    }
    var buffer = HEAPU8.slice(addr, addr + len);
    FS.msync(stream, buffer, offset, len, flags);
  }, getStreamFromFD: function getStreamFromFD(fd) {
    var stream = FS.getStreamChecked(fd);
    return stream;
  }, varargs: void 0, getStr: function getStr(ptr) {
    var ret = UTF8ToString(ptr);
    return ret;
  } };
  function ___syscall_chmod(path, mode) {
    try {
      path = SYSCALLS.getStr(path);
      FS.chmod(path, mode);
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_faccessat(dirfd, path, amode, flags) {
    try {
      path = SYSCALLS.getStr(path);
      assert(!flags || flags == 512);
      path = SYSCALLS.calculateAt(dirfd, path);
      if (amode & ~7) {
        return -28;
      }
      var lookup = FS.lookupPath(path, { follow: true });
      var node = lookup.node;
      if (!node) {
        return -44;
      }
      var perms = "";
      if (amode & 4) perms += "r";
      if (amode & 2) perms += "w";
      if (amode & 1) perms += "x";
      if (perms && FS.nodePermissions(node, perms)) {
        return -2;
      }
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_fchmod(fd, mode) {
    try {
      FS.fchmod(fd, mode);
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_fchown32(fd, owner, group) {
    try {
      FS.fchown(fd, owner, group);
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  var syscallGetVarargI = function syscallGetVarargI2() {
    assert(SYSCALLS.varargs != void 0);
    var ret = HEAP32[+SYSCALLS.varargs >> 2];
    SYSCALLS.varargs += 4;
    return ret;
  };
  var syscallGetVarargP = syscallGetVarargI;
  function ___syscall_fcntl64(fd, cmd, varargs) {
    SYSCALLS.varargs = varargs;
    try {
      var stream = SYSCALLS.getStreamFromFD(fd);
      switch (cmd) {
        case 0: {
          var arg = syscallGetVarargI();
          if (arg < 0) {
            return -28;
          }
          while (FS.streams[arg]) {
            arg++;
          }
          var newStream;
          newStream = FS.dupStream(stream, arg);
          return newStream.fd;
        }
        case 1:
        case 2:
          return 0;
        case 3:
          return stream.flags;
        case 4: {
          var arg = syscallGetVarargI();
          stream.flags |= arg;
          return 0;
        }
        case 12: {
          var arg = syscallGetVarargP();
          var offset = 0;
          HEAP16[arg + offset >> 1] = 2;
          checkInt16(2);
          return 0;
        }
        case 13:
        case 14:
          return 0;
      }
      return -28;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_fstat64(fd, buf) {
    try {
      return SYSCALLS.writeStat(buf, FS.fstat(fd));
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  var convertI32PairToI53Checked = function convertI32PairToI53Checked2(lo, hi) {
    assert(lo == lo >>> 0 || lo == (lo | 0));
    assert(hi === (hi | 0));
    return hi + 2097152 >>> 0 < 4194305 - !!lo ? (lo >>> 0) + hi * 4294967296 : NaN;
  };
  function ___syscall_ftruncate64(fd, length_low, length_high) {
    var length = convertI32PairToI53Checked(length_low, length_high);
    try {
      if (isNaN(length)) return -61;
      FS.ftruncate(fd, length);
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  var stringToUTF8 = function stringToUTF82(str, outPtr, maxBytesToWrite) {
    assert(typeof maxBytesToWrite == "number", "stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!");
    return stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
  };
  function ___syscall_getcwd(buf, size) {
    try {
      if (size === 0) return -28;
      var cwd = FS.cwd();
      var cwdLengthInBytes = lengthBytesUTF8(cwd) + 1;
      if (size < cwdLengthInBytes) return -68;
      stringToUTF8(cwd, buf, size);
      return cwdLengthInBytes;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_getdents64(fd, dirp, count) {
    try {
      var stream = SYSCALLS.getStreamFromFD(fd);
      stream.getdents || (stream.getdents = FS.readdir(stream.path));
      var struct_size = 280;
      var pos = 0;
      var off = FS.llseek(stream, 0, 1);
      var startIdx = Math.floor(off / struct_size);
      var endIdx = Math.min(stream.getdents.length, startIdx + Math.floor(count / struct_size));
      for (var idx = startIdx; idx < endIdx; idx++) {
        var id;
        var type;
        var name = stream.getdents[idx];
        if (name === ".") {
          id = stream.node.id;
          type = 4;
        } else if (name === "..") {
          var lookup = FS.lookupPath(stream.path, { parent: true });
          id = lookup.node.id;
          type = 4;
        } else {
          var child;
          try {
            child = FS.lookupNode(stream.node, name);
          } catch (e) {
            if ((e === null || e === void 0 ? void 0 : e.errno) === 28) {
              continue;
            }
            throw e;
          }
          id = child.id;
          type = FS.isChrdev(child.mode) ? 2 : FS.isDir(child.mode) ? 4 : FS.isLink(child.mode) ? 10 : 8;
        }
        assert(id);
        tempI64 = [id >>> 0, (tempDouble = id, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[dirp + pos >> 2] = tempI64[0], HEAP32[dirp + pos + 4 >> 2] = tempI64[1];
        checkInt64(id);
        tempI64 = [(idx + 1) * struct_size >>> 0, (tempDouble = (idx + 1) * struct_size, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[dirp + pos + 8 >> 2] = tempI64[0], HEAP32[dirp + pos + 12 >> 2] = tempI64[1];
        checkInt64((idx + 1) * struct_size);
        HEAP16[dirp + pos + 16 >> 1] = 280;
        checkInt16(280);
        HEAP8[dirp + pos + 18] = type;
        checkInt8(type);
        stringToUTF8(name, dirp + pos + 19, 256);
        pos += struct_size;
      }
      FS.llseek(stream, idx * struct_size, 0);
      return pos;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_ioctl(fd, op, varargs) {
    SYSCALLS.varargs = varargs;
    try {
      var stream = SYSCALLS.getStreamFromFD(fd);
      switch (op) {
        case 21509: {
          if (!stream.tty) return -59;
          return 0;
        }
        case 21505: {
          if (!stream.tty) return -59;
          if (stream.tty.ops.ioctl_tcgets) {
            var termios = stream.tty.ops.ioctl_tcgets(stream);
            var argp = syscallGetVarargP();
            HEAP32[argp >> 2] = termios.c_iflag || 0;
            checkInt32(termios.c_iflag || 0);
            HEAP32[argp + 4 >> 2] = termios.c_oflag || 0;
            checkInt32(termios.c_oflag || 0);
            HEAP32[argp + 8 >> 2] = termios.c_cflag || 0;
            checkInt32(termios.c_cflag || 0);
            HEAP32[argp + 12 >> 2] = termios.c_lflag || 0;
            checkInt32(termios.c_lflag || 0);
            for (var i = 0; i < 32; i++) {
              HEAP8[argp + i + 17] = termios.c_cc[i] || 0;
              checkInt8(termios.c_cc[i] || 0);
            }
            return 0;
          }
          return 0;
        }
        case 21510:
        case 21511:
        case 21512: {
          if (!stream.tty) return -59;
          return 0;
        }
        case 21506:
        case 21507:
        case 21508: {
          if (!stream.tty) return -59;
          if (stream.tty.ops.ioctl_tcsets) {
            var argp = syscallGetVarargP();
            var c_iflag = HEAP32[argp >> 2];
            var c_oflag = HEAP32[argp + 4 >> 2];
            var c_cflag = HEAP32[argp + 8 >> 2];
            var c_lflag = HEAP32[argp + 12 >> 2];
            var c_cc = [];
            for (var i = 0; i < 32; i++) {
              c_cc.push(HEAP8[argp + i + 17]);
            }
            return stream.tty.ops.ioctl_tcsets(stream.tty, op, { c_iflag, c_oflag, c_cflag, c_lflag, c_cc });
          }
          return 0;
        }
        case 21519: {
          if (!stream.tty) return -59;
          var argp = syscallGetVarargP();
          HEAP32[argp >> 2] = 0;
          checkInt32(0);
          return 0;
        }
        case 21520: {
          if (!stream.tty) return -59;
          return -28;
        }
        case 21537:
        case 21531: {
          var argp = syscallGetVarargP();
          return FS.ioctl(stream, op, argp);
        }
        case 21523: {
          if (!stream.tty) return -59;
          if (stream.tty.ops.ioctl_tiocgwinsz) {
            var winsize = stream.tty.ops.ioctl_tiocgwinsz(stream.tty);
            var argp = syscallGetVarargP();
            HEAP16[argp >> 1] = winsize[0];
            checkInt16(winsize[0]);
            HEAP16[argp + 2 >> 1] = winsize[1];
            checkInt16(winsize[1]);
          }
          return 0;
        }
        case 21524: {
          if (!stream.tty) return -59;
          return 0;
        }
        case 21515: {
          if (!stream.tty) return -59;
          return 0;
        }
        default:
          return -28;
      }
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_lstat64(path, buf) {
    try {
      path = SYSCALLS.getStr(path);
      return SYSCALLS.writeStat(buf, FS.lstat(path));
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_mkdirat(dirfd, path, mode) {
    try {
      path = SYSCALLS.getStr(path);
      path = SYSCALLS.calculateAt(dirfd, path);
      FS.mkdir(path, mode, 0);
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_newfstatat(dirfd, path, buf, flags) {
    try {
      path = SYSCALLS.getStr(path);
      var nofollow = flags & 256;
      var allowEmpty = flags & 4096;
      flags = flags & ~6400;
      assert(!flags, "unknown flags in __syscall_newfstatat: ".concat(flags));
      path = SYSCALLS.calculateAt(dirfd, path, allowEmpty);
      return SYSCALLS.writeStat(buf, nofollow ? FS.lstat(path) : FS.stat(path));
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_openat(dirfd, path, flags, varargs) {
    SYSCALLS.varargs = varargs;
    try {
      path = SYSCALLS.getStr(path);
      path = SYSCALLS.calculateAt(dirfd, path);
      var mode = varargs ? syscallGetVarargI() : 0;
      return FS.open(path, flags, mode).fd;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_readlinkat(dirfd, path, buf, bufsize) {
    try {
      path = SYSCALLS.getStr(path);
      path = SYSCALLS.calculateAt(dirfd, path);
      if (bufsize <= 0) return -28;
      var ret = FS.readlink(path);
      var len = Math.min(bufsize, lengthBytesUTF8(ret));
      var endChar = HEAP8[buf + len];
      stringToUTF8(ret, buf, bufsize + 1);
      HEAP8[buf + len] = endChar;
      return len;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_rmdir(path) {
    try {
      path = SYSCALLS.getStr(path);
      FS.rmdir(path);
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_stat64(path, buf) {
    try {
      path = SYSCALLS.getStr(path);
      return SYSCALLS.writeStat(buf, FS.stat(path));
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  function ___syscall_unlinkat(dirfd, path, flags) {
    try {
      path = SYSCALLS.getStr(path);
      path = SYSCALLS.calculateAt(dirfd, path);
      if (!flags) {
        FS.unlink(path);
      } else if (flags === 512) {
        FS.rmdir(path);
      } else {
        return -28;
      }
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  var readI53FromI64 = function readI53FromI642(ptr) {
    return HEAPU32[ptr >> 2] + HEAP32[ptr + 4 >> 2] * 4294967296;
  };
  function ___syscall_utimensat(dirfd, path, times, flags) {
    try {
      path = SYSCALLS.getStr(path);
      assert(!flags);
      path = SYSCALLS.calculateAt(dirfd, path, true);
      var now = Date.now(), atime, mtime;
      if (!times) {
        atime = now;
        mtime = now;
      } else {
        var seconds = readI53FromI64(times);
        var nanoseconds = HEAP32[times + 8 >> 2];
        if (nanoseconds == 1073741823) {
          atime = now;
        } else if (nanoseconds == 1073741822) {
          atime = null;
        } else {
          atime = seconds * 1e3 + nanoseconds / (1e3 * 1e3);
        }
        times += 16;
        seconds = readI53FromI64(times);
        nanoseconds = HEAP32[times + 8 >> 2];
        if (nanoseconds == 1073741823) {
          mtime = now;
        } else if (nanoseconds == 1073741822) {
          mtime = null;
        } else {
          mtime = seconds * 1e3 + nanoseconds / (1e3 * 1e3);
        }
      }
      if ((mtime !== null && mtime !== void 0 ? mtime : atime) !== null) {
        FS.utime(path, atime, mtime);
      }
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return -e.errno;
    }
  }
  var __abort_js = function __abort_js2() {
    return abort("native code called abort()");
  };
  var __embind_register_bigint = function __embind_register_bigint2(primitiveType, name, size, minRange, maxRange) {
  };
  var AsciiToString = function AsciiToString2(ptr) {
    var str = "";
    while (1) {
      var ch = HEAPU8[ptr++];
      if (!ch) return str;
      str += String.fromCharCode(ch);
    }
  };
  var awaitingDependencies = {};
  var registeredTypes = {};
  var typeDependencies = {};
  var BindingError = (function(_Error3) {
    "use strict";
    function BindingError2(message) {
      var _this3;
      _classCallCheck(this, BindingError2);
      _this3 = _callSuper(this, BindingError2, [message]);
      _this3.name = "BindingError";
      return _this3;
    }
    _inherits(BindingError2, _Error3);
    return _createClass(BindingError2);
  })(_wrapNativeSuper(Error));
  var throwBindingError = function throwBindingError2(message) {
    throw new BindingError(message);
  };
  function sharedRegisterType(rawType, registeredInstance) {
    var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    var name = registeredInstance.name;
    if (!rawType) {
      throwBindingError('type "'.concat(name, '" must have a positive integer typeid pointer'));
    }
    if (registeredTypes.hasOwnProperty(rawType)) {
      if (options.ignoreDuplicateRegistrations) {
        return;
      } else {
        throwBindingError("Cannot register type '".concat(name, "' twice"));
      }
    }
    registeredTypes[rawType] = registeredInstance;
    delete typeDependencies[rawType];
    if (awaitingDependencies.hasOwnProperty(rawType)) {
      var callbacks = awaitingDependencies[rawType];
      delete awaitingDependencies[rawType];
      callbacks.forEach(function(cb) {
        return cb();
      });
    }
  }
  function registerType(rawType, registeredInstance) {
    var options = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    return sharedRegisterType(rawType, registeredInstance, options);
  }
  var __embind_register_bool = function __embind_register_bool2(rawType, name, trueValue, falseValue) {
    name = AsciiToString(name);
    registerType(rawType, { name, fromWireType: function fromWireType(wt) {
      return !!wt;
    }, toWireType: function toWireType(destructors, o) {
      return o ? trueValue : falseValue;
    }, readValueFromPointer: function readValueFromPointer(pointer) {
      return this.fromWireType(HEAPU8[pointer]);
    }, destructorFunction: null });
  };
  var shallowCopyInternalPointer = function shallowCopyInternalPointer2(o) {
    return { count: o.count, deleteScheduled: o.deleteScheduled, preservePointerOnDelete: o.preservePointerOnDelete, ptr: o.ptr, ptrType: o.ptrType, smartPtr: o.smartPtr, smartPtrType: o.smartPtrType };
  };
  var throwInstanceAlreadyDeleted = function throwInstanceAlreadyDeleted2(obj) {
    function getInstanceTypeName(handle) {
      return handle.$$.ptrType.registeredClass.name;
    }
    throwBindingError(getInstanceTypeName(obj) + " instance already deleted");
  };
  var finalizationRegistry = false;
  var detachFinalizer = function detachFinalizer2(handle) {
  };
  var runDestructor = function runDestructor2($$) {
    if ($$.smartPtr) {
      $$.smartPtrType.rawDestructor($$.smartPtr);
    } else {
      $$.ptrType.registeredClass.rawDestructor($$.ptr);
    }
  };
  var releaseClassHandle = function releaseClassHandle2($$) {
    $$.count.value -= 1;
    var toDelete = 0 === $$.count.value;
    if (toDelete) {
      runDestructor($$);
    }
  };
  var _downcastPointer = function downcastPointer(ptr, ptrClass, desiredClass) {
    if (ptrClass === desiredClass) {
      return ptr;
    }
    if (void 0 === desiredClass.baseClass) {
      return null;
    }
    var rv = _downcastPointer(ptr, ptrClass, desiredClass.baseClass);
    if (rv === null) {
      return null;
    }
    return desiredClass.downcast(rv);
  };
  var registeredPointers = {};
  var registeredInstances = {};
  var getBasestPointer = function getBasestPointer2(class_, ptr) {
    if (ptr === void 0) {
      throwBindingError("ptr should not be undefined");
    }
    while (class_.baseClass) {
      ptr = class_.upcast(ptr);
      class_ = class_.baseClass;
    }
    return ptr;
  };
  var getInheritedInstance = function getInheritedInstance2(class_, ptr) {
    ptr = getBasestPointer(class_, ptr);
    return registeredInstances[ptr];
  };
  var InternalError = (function(_Error4) {
    "use strict";
    function InternalError2(message) {
      var _this4;
      _classCallCheck(this, InternalError2);
      _this4 = _callSuper(this, InternalError2, [message]);
      _this4.name = "InternalError";
      return _this4;
    }
    _inherits(InternalError2, _Error4);
    return _createClass(InternalError2);
  })(_wrapNativeSuper(Error));
  var throwInternalError = function throwInternalError2(message) {
    throw new InternalError(message);
  };
  var makeClassHandle = function makeClassHandle2(prototype, record) {
    if (!record.ptrType || !record.ptr) {
      throwInternalError("makeClassHandle requires ptr and ptrType");
    }
    var hasSmartPtrType = !!record.smartPtrType;
    var hasSmartPtr = !!record.smartPtr;
    if (hasSmartPtrType !== hasSmartPtr) {
      throwInternalError("Both smartPtrType and smartPtr must be specified");
    }
    record.count = { value: 1 };
    return _attachFinalizer(Object.create(prototype, { $$: { value: record, writable: true } }));
  };
  function RegisteredPointer_fromWireType(ptr) {
    var rawPointer = this.getPointee(ptr);
    if (!rawPointer) {
      this.destructor(ptr);
      return null;
    }
    var registeredInstance = getInheritedInstance(this.registeredClass, rawPointer);
    if (void 0 !== registeredInstance) {
      if (0 === registeredInstance.$$.count.value) {
        registeredInstance.$$.ptr = rawPointer;
        registeredInstance.$$.smartPtr = ptr;
        return registeredInstance["clone"]();
      } else {
        var rv = registeredInstance["clone"]();
        this.destructor(ptr);
        return rv;
      }
    }
    function makeDefaultHandle() {
      if (this.isSmartPointer) {
        return makeClassHandle(this.registeredClass.instancePrototype, { ptrType: this.pointeeType, ptr: rawPointer, smartPtrType: this, smartPtr: ptr });
      } else {
        return makeClassHandle(this.registeredClass.instancePrototype, { ptrType: this, ptr });
      }
    }
    var actualType = this.registeredClass.getActualType(rawPointer);
    var registeredPointerRecord = registeredPointers[actualType];
    if (!registeredPointerRecord) {
      return makeDefaultHandle.call(this);
    }
    var toType;
    if (this.isConst) {
      toType = registeredPointerRecord.constPointerType;
    } else {
      toType = registeredPointerRecord.pointerType;
    }
    var dp = _downcastPointer(rawPointer, this.registeredClass, toType.registeredClass);
    if (dp === null) {
      return makeDefaultHandle.call(this);
    }
    if (this.isSmartPointer) {
      return makeClassHandle(toType.registeredClass.instancePrototype, { ptrType: toType, ptr: dp, smartPtrType: this, smartPtr: ptr });
    } else {
      return makeClassHandle(toType.registeredClass.instancePrototype, { ptrType: toType, ptr: dp });
    }
  }
  var _attachFinalizer = function attachFinalizer(handle) {
    if (!globalThis.FinalizationRegistry) {
      _attachFinalizer = function attachFinalizer2(handle2) {
        return handle2;
      };
      return handle;
    }
    finalizationRegistry = new FinalizationRegistry(function(info) {
      console.warn(info.leakWarning);
      releaseClassHandle(info.$$);
    });
    _attachFinalizer = function attachFinalizer2(handle2) {
      var $$ = handle2.$$;
      var hasSmartPtr = !!$$.smartPtr;
      if (hasSmartPtr) {
        var info = { $$ };
        var cls = $$.ptrType.registeredClass;
        var err2 = new Error("Embind found a leaked C++ instance ".concat(cls.name, " <").concat(ptrToString($$.ptr), ">.\n") + "We'll free it automatically in this case, but this functionality is not reliable across various environments.\nMake sure to invoke .delete() manually once you're done with the instance instead.\nOriginally allocated");
        if ("captureStackTrace" in Error) {
          Error.captureStackTrace(err2, RegisteredPointer_fromWireType);
        }
        info.leakWarning = err2.stack.replace(/^Error: /, "");
        finalizationRegistry.register(handle2, info, handle2);
      }
      return handle2;
    };
    detachFinalizer = function detachFinalizer2(handle2) {
      return finalizationRegistry.unregister(handle2);
    };
    return _attachFinalizer(handle);
  };
  var deletionQueue = [];
  var flushPendingDeletes = function flushPendingDeletes2() {
    while (deletionQueue.length) {
      var obj = deletionQueue.pop();
      obj.$$.deleteScheduled = false;
      obj["delete"]();
    }
  };
  var delayFunction;
  var init_ClassHandle = function init_ClassHandle2() {
    var proto = ClassHandle.prototype;
    Object.assign(proto, { isAliasOf: function isAliasOf(other) {
      if (!(this instanceof ClassHandle)) {
        return false;
      }
      if (!(other instanceof ClassHandle)) {
        return false;
      }
      var leftClass = this.$$.ptrType.registeredClass;
      var left = this.$$.ptr;
      other.$$ = other.$$;
      var rightClass = other.$$.ptrType.registeredClass;
      var right = other.$$.ptr;
      while (leftClass.baseClass) {
        left = leftClass.upcast(left);
        leftClass = leftClass.baseClass;
      }
      while (rightClass.baseClass) {
        right = rightClass.upcast(right);
        rightClass = rightClass.baseClass;
      }
      return leftClass === rightClass && left === right;
    }, clone: function clone() {
      if (!this.$$.ptr) {
        throwInstanceAlreadyDeleted(this);
      }
      if (this.$$.preservePointerOnDelete) {
        this.$$.count.value += 1;
        return this;
      } else {
        var clone2 = _attachFinalizer(Object.create(Object.getPrototypeOf(this), { $$: { value: shallowCopyInternalPointer(this.$$) } }));
        clone2.$$.count.value += 1;
        clone2.$$.deleteScheduled = false;
        return clone2;
      }
    }, delete: function _delete() {
      if (!this.$$.ptr) {
        throwInstanceAlreadyDeleted(this);
      }
      if (this.$$.deleteScheduled && !this.$$.preservePointerOnDelete) {
        throwBindingError("Object already scheduled for deletion");
      }
      detachFinalizer(this);
      releaseClassHandle(this.$$);
      if (!this.$$.preservePointerOnDelete) {
        this.$$.smartPtr = void 0;
        this.$$.ptr = void 0;
      }
    }, isDeleted: function isDeleted() {
      return !this.$$.ptr;
    }, deleteLater: function deleteLater() {
      if (!this.$$.ptr) {
        throwInstanceAlreadyDeleted(this);
      }
      if (this.$$.deleteScheduled && !this.$$.preservePointerOnDelete) {
        throwBindingError("Object already scheduled for deletion");
      }
      deletionQueue.push(this);
      if (deletionQueue.length === 1 && delayFunction) {
        delayFunction(flushPendingDeletes);
      }
      this.$$.deleteScheduled = true;
      return this;
    } });
    var symbolDispose = Symbol.dispose;
    if (symbolDispose) {
      proto[symbolDispose] = proto["delete"];
    }
  };
  function ClassHandle() {
  }
  var createNamedFunction = function createNamedFunction2(name, func) {
    return Object.defineProperty(func, "name", { value: name });
  };
  var ensureOverloadTable = function ensureOverloadTable2(proto, methodName, humanName) {
    if (void 0 === proto[methodName].overloadTable) {
      var prevFunc = proto[methodName];
      proto[methodName] = function() {
        for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
          args[_key2] = arguments[_key2];
        }
        if (!proto[methodName].overloadTable.hasOwnProperty(args.length)) {
          throwBindingError("Function '".concat(humanName, "' called with an invalid number of arguments (").concat(args.length, ") - expects one of (").concat(proto[methodName].overloadTable, ")!"));
        }
        return proto[methodName].overloadTable[args.length].apply(this, args);
      };
      proto[methodName].overloadTable = [];
      proto[methodName].overloadTable[prevFunc.argCount] = prevFunc;
    }
  };
  var exposePublicSymbol = function exposePublicSymbol2(name, value, numArguments) {
    if (Module.hasOwnProperty(name)) {
      if (void 0 === numArguments || void 0 !== Module[name].overloadTable && void 0 !== Module[name].overloadTable[numArguments]) {
        throwBindingError("Cannot register public name '".concat(name, "' twice"));
      }
      ensureOverloadTable(Module, name, name);
      if (Module[name].overloadTable.hasOwnProperty(numArguments)) {
        throwBindingError("Cannot register multiple overloads of a function with the same number of arguments (".concat(numArguments, ")!"));
      }
      Module[name].overloadTable[numArguments] = value;
    } else {
      Module[name] = value;
      Module[name].argCount = numArguments;
    }
  };
  var char_0 = 48;
  var char_9 = 57;
  var makeLegalFunctionName = function makeLegalFunctionName2(name) {
    assert(typeof name === "string");
    name = name.replace(/[^a-zA-Z0-9_]/g, "$");
    var f = name.charCodeAt(0);
    if (f >= char_0 && f <= char_9) {
      return "_".concat(name);
    }
    return name;
  };
  function RegisteredClass(name, constructor, instancePrototype, rawDestructor, baseClass, getActualType, upcast, downcast) {
    this.name = name;
    this.constructor = constructor;
    this.instancePrototype = instancePrototype;
    this.rawDestructor = rawDestructor;
    this.baseClass = baseClass;
    this.getActualType = getActualType;
    this.upcast = upcast;
    this.downcast = downcast;
    this.pureVirtualFunctions = [];
  }
  var upcastPointer = function upcastPointer2(ptr, ptrClass, desiredClass) {
    while (ptrClass !== desiredClass) {
      if (!ptrClass.upcast) {
        throwBindingError("Expected null or instance of ".concat(desiredClass.name, ", got an instance of ").concat(ptrClass.name));
      }
      ptr = ptrClass.upcast(ptr);
      ptrClass = ptrClass.baseClass;
    }
    return ptr;
  };
  var embindRepr = function embindRepr2(v) {
    if (v === null) {
      return "null";
    }
    var t = _typeof(v);
    if (t === "object" || t === "array" || t === "function") {
      return v.toString();
    } else {
      return "" + v;
    }
  };
  function constNoSmartPtrRawPointerToWireType(destructors, handle) {
    if (handle === null) {
      if (this.isReference) {
        throwBindingError("null is not a valid ".concat(this.name));
      }
      return 0;
    }
    if (!handle.$$) {
      throwBindingError('Cannot pass "'.concat(embindRepr(handle), '" as a ').concat(this.name));
    }
    if (!handle.$$.ptr) {
      throwBindingError("Cannot pass deleted object as a pointer of type ".concat(this.name));
    }
    var handleClass = handle.$$.ptrType.registeredClass;
    var ptr = upcastPointer(handle.$$.ptr, handleClass, this.registeredClass);
    return ptr;
  }
  function genericPointerToWireType(destructors, handle) {
    var ptr;
    if (handle === null) {
      if (this.isReference) {
        throwBindingError("null is not a valid ".concat(this.name));
      }
      if (this.isSmartPointer) {
        ptr = this.rawConstructor();
        if (destructors !== null) {
          destructors.push(this.rawDestructor, ptr);
        }
        return ptr;
      } else {
        return 0;
      }
    }
    if (!handle || !handle.$$) {
      throwBindingError('Cannot pass "'.concat(embindRepr(handle), '" as a ').concat(this.name));
    }
    if (!handle.$$.ptr) {
      throwBindingError("Cannot pass deleted object as a pointer of type ".concat(this.name));
    }
    if (!this.isConst && handle.$$.ptrType.isConst) {
      throwBindingError("Cannot convert argument of type ".concat(handle.$$.smartPtrType ? handle.$$.smartPtrType.name : handle.$$.ptrType.name, " to parameter type ").concat(this.name));
    }
    var handleClass = handle.$$.ptrType.registeredClass;
    ptr = upcastPointer(handle.$$.ptr, handleClass, this.registeredClass);
    if (this.isSmartPointer) {
      if (void 0 === handle.$$.smartPtr) {
        throwBindingError("Passing raw pointer to smart pointer is illegal");
      }
      switch (this.sharingPolicy) {
        case 0:
          if (handle.$$.smartPtrType === this) {
            ptr = handle.$$.smartPtr;
          } else {
            throwBindingError("Cannot convert argument of type ".concat(handle.$$.smartPtrType ? handle.$$.smartPtrType.name : handle.$$.ptrType.name, " to parameter type ").concat(this.name));
          }
          break;
        case 1:
          ptr = handle.$$.smartPtr;
          break;
        case 2:
          if (handle.$$.smartPtrType === this) {
            ptr = handle.$$.smartPtr;
          } else {
            var clonedHandle = handle["clone"]();
            ptr = this.rawShare(ptr, Emval.toHandle(function() {
              return clonedHandle["delete"]();
            }));
            if (destructors !== null) {
              destructors.push(this.rawDestructor, ptr);
            }
          }
          break;
        default:
          throwBindingError("Unsupported sharing policy");
      }
    }
    return ptr;
  }
  function nonConstNoSmartPtrRawPointerToWireType(destructors, handle) {
    if (handle === null) {
      if (this.isReference) {
        throwBindingError("null is not a valid ".concat(this.name));
      }
      return 0;
    }
    if (!handle.$$) {
      throwBindingError('Cannot pass "'.concat(embindRepr(handle), '" as a ').concat(this.name));
    }
    if (!handle.$$.ptr) {
      throwBindingError("Cannot pass deleted object as a pointer of type ".concat(this.name));
    }
    if (handle.$$.ptrType.isConst) {
      throwBindingError("Cannot convert argument of type ".concat(handle.$$.ptrType.name, " to parameter type ").concat(this.name));
    }
    var handleClass = handle.$$.ptrType.registeredClass;
    var ptr = upcastPointer(handle.$$.ptr, handleClass, this.registeredClass);
    return ptr;
  }
  function readPointer(pointer) {
    return this.fromWireType(HEAPU32[pointer >> 2]);
  }
  var init_RegisteredPointer = function init_RegisteredPointer2() {
    Object.assign(RegisteredPointer.prototype, { getPointee: function getPointee(ptr) {
      if (this.rawGetPointee) {
        ptr = this.rawGetPointee(ptr);
      }
      return ptr;
    }, destructor: function destructor(ptr) {
      var _this$rawDestructor;
      (_this$rawDestructor = this.rawDestructor) === null || _this$rawDestructor === void 0 || _this$rawDestructor.call(this, ptr);
    }, readValueFromPointer: readPointer, fromWireType: RegisteredPointer_fromWireType });
  };
  function RegisteredPointer(name, registeredClass, isReference, isConst, isSmartPointer, pointeeType, sharingPolicy, rawGetPointee, rawConstructor, rawShare, rawDestructor) {
    this.name = name;
    this.registeredClass = registeredClass;
    this.isReference = isReference;
    this.isConst = isConst;
    this.isSmartPointer = isSmartPointer;
    this.pointeeType = pointeeType;
    this.sharingPolicy = sharingPolicy;
    this.rawGetPointee = rawGetPointee;
    this.rawConstructor = rawConstructor;
    this.rawShare = rawShare;
    this.rawDestructor = rawDestructor;
    if (!isSmartPointer && registeredClass.baseClass === void 0) {
      if (isConst) {
        this.toWireType = constNoSmartPtrRawPointerToWireType;
        this.destructorFunction = null;
      } else {
        this.toWireType = nonConstNoSmartPtrRawPointerToWireType;
        this.destructorFunction = null;
      }
    } else {
      this.toWireType = genericPointerToWireType;
    }
  }
  var replacePublicSymbol = function replacePublicSymbol2(name, value, numArguments) {
    if (!Module.hasOwnProperty(name)) {
      throwInternalError("Replacing nonexistent public symbol");
    }
    if (void 0 !== Module[name].overloadTable && void 0 !== numArguments) {
      Module[name].overloadTable[numArguments] = value;
    } else {
      Module[name] = value;
      Module[name].argCount = numArguments;
    }
  };
  var dynCalls = {};
  var dynCallLegacy = function dynCallLegacy2(sig, ptr, args) {
    sig = sig.replace(/p/g, "i");
    assert(sig in dynCalls, "bad function pointer type - sig is not in dynCalls: '".concat(sig, "'"));
    if (args !== null && args !== void 0 && args.length) {
      assert(args.length === sig.substring(1).replace(/j/g, "--").length);
    } else {
      assert(sig.length == 1);
    }
    var f = dynCalls[sig];
    return f.apply(void 0, [ptr].concat(_toConsumableArray(args)));
  };
  var dynCall = function dynCall2(sig, ptr) {
    var args = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
    var promising = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : false;
    assert(ptr, "null function pointer in dynCall");
    assert(!promising, "async dynCall is not supported in this mode");
    if (sig.includes("j")) {
      return dynCallLegacy(sig, ptr, args);
    }
    assert(getWasmTableEntry(ptr), "missing table entry in dynCall: ".concat(ptr));
    var func = getWasmTableEntry(ptr);
    var rtn = func.apply(void 0, _toConsumableArray(args));
    function convert(rtn2) {
      return rtn2;
    }
    return convert(rtn);
  };
  var getDynCaller = function getDynCaller2(sig, ptr) {
    var promising = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
    assert(sig.includes("j") || sig.includes("p"), "getDynCaller should only be called with i64 sigs");
    return function() {
      for (var _len3 = arguments.length, args = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
        args[_key3] = arguments[_key3];
      }
      return dynCall(sig, ptr, args, promising);
    };
  };
  var embind__requireFunction = function embind__requireFunction2(signature, rawFunction) {
    var isAsync = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
    assert(!isAsync, "Async bindings are only supported with JSPI.");
    signature = AsciiToString(signature);
    function makeDynCaller() {
      if (signature.includes("j")) {
        return getDynCaller(signature, rawFunction);
      }
      var rtn = getWasmTableEntry(rawFunction);
      return rtn;
    }
    var fp = makeDynCaller();
    if (typeof fp != "function") {
      throwBindingError("unknown function pointer with signature ".concat(signature, ": ").concat(rawFunction));
    }
    return fp;
  };
  var UnboundTypeError = (function(_Error5) {
    "use strict";
    function UnboundTypeError2() {
      _classCallCheck(this, UnboundTypeError2);
      return _callSuper(this, UnboundTypeError2, arguments);
    }
    _inherits(UnboundTypeError2, _Error5);
    return _createClass(UnboundTypeError2);
  })(_wrapNativeSuper(Error));
  var getTypeName = function getTypeName2(type) {
    var ptr = ___getTypeName(type);
    var rv = AsciiToString(ptr);
    _free(ptr);
    return rv;
  };
  var throwUnboundTypeError = function throwUnboundTypeError2(message, types) {
    var unboundTypes = [];
    var seen = {};
    function visit(type) {
      if (seen[type]) {
        return;
      }
      if (registeredTypes[type]) {
        return;
      }
      if (typeDependencies[type]) {
        typeDependencies[type].forEach(visit);
        return;
      }
      unboundTypes.push(type);
      seen[type] = true;
    }
    types.forEach(visit);
    throw new UnboundTypeError("".concat(message, ": ") + unboundTypes.map(getTypeName).join([", "]));
  };
  var whenDependentTypesAreResolved = function whenDependentTypesAreResolved2(myTypes, dependentTypes, getTypeConverters) {
    myTypes.forEach(function(type) {
      return typeDependencies[type] = dependentTypes;
    });
    function onComplete(typeConverters2) {
      var myTypeConverters = getTypeConverters(typeConverters2);
      if (myTypeConverters.length !== myTypes.length) {
        throwInternalError("Mismatched type converter count");
      }
      for (var i = 0; i < myTypes.length; ++i) {
        registerType(myTypes[i], myTypeConverters[i]);
      }
    }
    var typeConverters = new Array(dependentTypes.length);
    var unregisteredTypes = [];
    var registered = 0;
    var _iterator8 = _createForOfIteratorHelper(dependentTypes.entries()), _step8;
    try {
      var _loop2 = function _loop22() {
        var _step8$value = _slicedToArray(_step8.value, 2), i = _step8$value[0], dt = _step8$value[1];
        if (registeredTypes.hasOwnProperty(dt)) {
          typeConverters[i] = registeredTypes[dt];
        } else {
          unregisteredTypes.push(dt);
          if (!awaitingDependencies.hasOwnProperty(dt)) {
            awaitingDependencies[dt] = [];
          }
          awaitingDependencies[dt].push(function() {
            typeConverters[i] = registeredTypes[dt];
            ++registered;
            if (registered === unregisteredTypes.length) {
              onComplete(typeConverters);
            }
          });
        }
      };
      for (_iterator8.s(); !(_step8 = _iterator8.n()).done; ) {
        _loop2();
      }
    } catch (err2) {
      _iterator8.e(err2);
    } finally {
      _iterator8.f();
    }
    if (0 === unregisteredTypes.length) {
      onComplete(typeConverters);
    }
  };
  var __embind_register_class = function __embind_register_class2(rawType, rawPointerType, rawConstPointerType, baseClassRawType, getActualTypeSignature, getActualType, upcastSignature, upcast, downcastSignature, downcast, name, destructorSignature, rawDestructor) {
    name = AsciiToString(name);
    getActualType = embind__requireFunction(getActualTypeSignature, getActualType);
    upcast && (upcast = embind__requireFunction(upcastSignature, upcast));
    downcast && (downcast = embind__requireFunction(downcastSignature, downcast));
    rawDestructor = embind__requireFunction(destructorSignature, rawDestructor);
    var legalFunctionName = makeLegalFunctionName(name);
    exposePublicSymbol(legalFunctionName, function() {
      throwUnboundTypeError("Cannot construct ".concat(name, " due to unbound types"), [baseClassRawType]);
    });
    whenDependentTypesAreResolved([rawType, rawPointerType, rawConstPointerType], baseClassRawType ? [baseClassRawType] : [], function(base) {
      base = base[0];
      var baseClass;
      var basePrototype;
      if (baseClassRawType) {
        baseClass = base.registeredClass;
        basePrototype = baseClass.instancePrototype;
      } else {
        basePrototype = ClassHandle.prototype;
      }
      var constructor = createNamedFunction(name, function() {
        if (Object.getPrototypeOf(this) !== instancePrototype) {
          throw new BindingError("Use 'new' to construct ".concat(name));
        }
        if (void 0 === registeredClass.constructor_body) {
          throw new BindingError("".concat(name, " has no accessible constructor"));
        }
        for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
          args[_key4] = arguments[_key4];
        }
        var body = registeredClass.constructor_body[args.length];
        if (void 0 === body) {
          throw new BindingError("Tried to invoke ctor of ".concat(name, " with invalid number of parameters (").concat(args.length, ") - expected (").concat(Object.keys(registeredClass.constructor_body).toString(), ") parameters instead!"));
        }
        return body.apply(this, args);
      });
      var instancePrototype = Object.create(basePrototype, { constructor: { value: constructor } });
      constructor.prototype = instancePrototype;
      var registeredClass = new RegisteredClass(name, constructor, instancePrototype, rawDestructor, baseClass, getActualType, upcast, downcast);
      if (registeredClass.baseClass) {
        var _registeredClass$base, _registeredClass$base2;
        (_registeredClass$base2 = (_registeredClass$base = registeredClass.baseClass).__derivedClasses) !== null && _registeredClass$base2 !== void 0 ? _registeredClass$base2 : _registeredClass$base.__derivedClasses = [];
        registeredClass.baseClass.__derivedClasses.push(registeredClass);
      }
      var referenceConverter = new RegisteredPointer(name, registeredClass, true, false, false);
      var pointerConverter = new RegisteredPointer(name + "*", registeredClass, false, false, false);
      var constPointerConverter = new RegisteredPointer(name + " const*", registeredClass, false, true, false);
      registeredPointers[rawType] = { pointerType: pointerConverter, constPointerType: constPointerConverter };
      replacePublicSymbol(legalFunctionName, constructor);
      return [referenceConverter, pointerConverter, constPointerConverter];
    });
  };
  var runDestructors = function runDestructors2(destructors) {
    while (destructors.length) {
      var ptr = destructors.pop();
      var del = destructors.pop();
      del(ptr);
    }
  };
  function usesDestructorStack(argTypes) {
    for (var i = 1; i < argTypes.length; ++i) {
      if (argTypes[i] !== null && argTypes[i].destructorFunction === void 0) {
        return true;
      }
    }
    return false;
  }
  function checkArgCount(numArgs, minArgs, maxArgs, humanName, throwBindingError2) {
    if (numArgs < minArgs || numArgs > maxArgs) {
      var argCountMessage = minArgs == maxArgs ? minArgs : "".concat(minArgs, " to ").concat(maxArgs);
      throwBindingError2("function ".concat(humanName, " called with ").concat(numArgs, " arguments, expected ").concat(argCountMessage));
    }
  }
  function createJsInvoker(argTypes, isClassMethodFunc, returns, isAsync) {
    var needsDestructorStack = usesDestructorStack(argTypes);
    var argCount = argTypes.length - 2;
    var argsList = [];
    var argsListWired = ["fn"];
    if (isClassMethodFunc) {
      argsListWired.push("thisWired");
    }
    for (var i = 0; i < argCount; ++i) {
      argsList.push("arg".concat(i));
      argsListWired.push("arg".concat(i, "Wired"));
    }
    argsList = argsList.join(",");
    argsListWired = argsListWired.join(",");
    var invokerFnBody = "return function (".concat(argsList, ") {\n");
    invokerFnBody += "checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);\n";
    if (needsDestructorStack) {
      invokerFnBody += "var destructors = [];\n";
    }
    var dtorStack = needsDestructorStack ? "destructors" : "null";
    var args1 = ["humanName", "throwBindingError", "invoker", "fn", "runDestructors", "fromRetWire", "toClassParamWire"];
    if (isClassMethodFunc) {
      invokerFnBody += "var thisWired = toClassParamWire(".concat(dtorStack, ", this);\n");
    }
    for (var i = 0; i < argCount; ++i) {
      var argName = "toArg".concat(i, "Wire");
      invokerFnBody += "var arg".concat(i, "Wired = ").concat(argName, "(").concat(dtorStack, ", arg").concat(i, ");\n");
      args1.push(argName);
    }
    invokerFnBody += (returns || isAsync ? "var rv = " : "") + "invoker(".concat(argsListWired, ");\n");
    if (needsDestructorStack) {
      invokerFnBody += "runDestructors(destructors);\n";
    } else {
      for (var i = isClassMethodFunc ? 1 : 2; i < argTypes.length; ++i) {
        var paramName = i === 1 ? "thisWired" : "arg" + (i - 2) + "Wired";
        if (argTypes[i].destructorFunction !== null) {
          invokerFnBody += "".concat(paramName, "_dtor(").concat(paramName, ");\n");
          args1.push("".concat(paramName, "_dtor"));
        }
      }
    }
    if (returns) {
      invokerFnBody += "var ret = fromRetWire(rv);\nreturn ret;\n";
    } else {
    }
    invokerFnBody += "}\n";
    args1.push("checkArgCount", "minArgs", "maxArgs");
    invokerFnBody = "if (arguments.length !== ".concat(args1.length, '){ throw new Error(humanName + "Expected ').concat(args1.length, ' closure arguments " + arguments.length + " given."); }\n').concat(invokerFnBody);
    return new Function(args1, invokerFnBody);
  }
  function getRequiredArgCount(argTypes) {
    var requiredArgCount = argTypes.length - 2;
    for (var i = argTypes.length - 1; i >= 2; --i) {
      if (!argTypes[i].optional) {
        break;
      }
      requiredArgCount--;
    }
    return requiredArgCount;
  }
  function craftInvokerFunction(humanName, argTypes, classType, cppInvokerFunc, cppTargetFunc, isAsync) {
    var argCount = argTypes.length;
    if (argCount < 2) {
      throwBindingError("argTypes array size mismatch! Must at least get return value and 'this' types!");
    }
    assert(!isAsync, "Async bindings are only supported with JSPI.");
    var isClassMethodFunc = argTypes[1] !== null && classType !== null;
    var needsDestructorStack = usesDestructorStack(argTypes);
    var returns = !argTypes[0].isVoid;
    var expectedArgCount = argCount - 2;
    var minArgs = getRequiredArgCount(argTypes);
    var retType = argTypes[0];
    var instType = argTypes[1];
    var closureArgs = [humanName, throwBindingError, cppInvokerFunc, cppTargetFunc, runDestructors, retType.fromWireType.bind(retType), instType === null || instType === void 0 ? void 0 : instType.toWireType.bind(instType)];
    for (var i = 2; i < argCount; ++i) {
      var argType = argTypes[i];
      closureArgs.push(argType.toWireType.bind(argType));
    }
    if (!needsDestructorStack) {
      for (var i = isClassMethodFunc ? 1 : 2; i < argTypes.length; ++i) {
        if (argTypes[i].destructorFunction !== null) {
          closureArgs.push(argTypes[i].destructorFunction);
        }
      }
    }
    closureArgs.push(checkArgCount, minArgs, expectedArgCount);
    var invokerFactory = createJsInvoker(argTypes, isClassMethodFunc, returns, isAsync);
    var invokerFn = invokerFactory.apply(void 0, closureArgs);
    return createNamedFunction(humanName, invokerFn);
  }
  var heap32VectorToArray = function heap32VectorToArray2(count, firstElement) {
    var array = [];
    for (var i = 0; i < count; i++) {
      array.push(HEAPU32[firstElement + i * 4 >> 2]);
    }
    return array;
  };
  var getFunctionName = function getFunctionName2(signature) {
    signature = signature.trim();
    var argsIndex = signature.indexOf("(");
    if (argsIndex === -1) return signature;
    assert(signature.endsWith(")"), "Parentheses for argument names should match.");
    return signature.slice(0, argsIndex);
  };
  var __embind_register_class_function = function __embind_register_class_function2(rawClassType, methodName, argCount, rawArgTypesAddr, invokerSignature, rawInvoker, context, isPureVirtual, isAsync, isNonnullReturn) {
    var rawArgTypes = heap32VectorToArray(argCount, rawArgTypesAddr);
    methodName = AsciiToString(methodName);
    methodName = getFunctionName(methodName);
    rawInvoker = embind__requireFunction(invokerSignature, rawInvoker, isAsync);
    whenDependentTypesAreResolved([], [rawClassType], function(classType) {
      classType = classType[0];
      var humanName = "".concat(classType.name, ".").concat(methodName);
      if (methodName.startsWith("@@")) {
        methodName = Symbol[methodName.substring(2)];
      }
      if (isPureVirtual) {
        classType.registeredClass.pureVirtualFunctions.push(methodName);
      }
      function unboundTypesHandler() {
        throwUnboundTypeError("Cannot call ".concat(humanName, " due to unbound types"), rawArgTypes);
      }
      var proto = classType.registeredClass.instancePrototype;
      var method = proto[methodName];
      if (void 0 === method || void 0 === method.overloadTable && method.className !== classType.name && method.argCount === argCount - 2) {
        unboundTypesHandler.argCount = argCount - 2;
        unboundTypesHandler.className = classType.name;
        proto[methodName] = unboundTypesHandler;
      } else {
        ensureOverloadTable(proto, methodName, humanName);
        proto[methodName].overloadTable[argCount - 2] = unboundTypesHandler;
      }
      whenDependentTypesAreResolved([], rawArgTypes, function(argTypes) {
        var memberFunction = craftInvokerFunction(humanName, argTypes, classType, rawInvoker, context, isAsync);
        if (void 0 === proto[methodName].overloadTable) {
          memberFunction.argCount = argCount - 2;
          proto[methodName] = memberFunction;
        } else {
          proto[methodName].overloadTable[argCount - 2] = memberFunction;
        }
        return [];
      });
      return [];
    });
  };
  var emval_freelist = [];
  var emval_handles = [0, 1, , 1, null, 1, true, 1, false, 1];
  var emval_exception_decrefs = [];
  var __emval_decref = function __emval_decref2(handle) {
    if (handle > 9 && 0 === --emval_handles[handle + 1]) {
      assert(emval_handles[handle] !== void 0, "Decref for unallocated handle.");
      var value = emval_handles[handle];
      emval_handles[handle] = void 0;
      var destructor = emval_exception_decrefs[handle];
      if (destructor) {
        emval_exception_decrefs[handle] = void 0;
        destructor(value);
      }
      emval_freelist.push(handle);
    }
  };
  var Emval = { toValue: function toValue(handle) {
    if (!handle) {
      throwBindingError("Cannot use deleted val. handle = ".concat(handle));
    }
    assert(handle === 2 || emval_handles[handle] !== void 0 && handle % 2 === 0, "invalid handle: ".concat(handle));
    return emval_handles[handle];
  }, toHandle: function toHandle(value) {
    switch (value) {
      case void 0:
        return 2;
      case null:
        return 4;
      case true:
        return 6;
      case false:
        return 8;
      default: {
        var handle = emval_freelist.pop() || emval_handles.length;
        emval_handles[handle] = value;
        emval_handles[handle + 1] = 1;
        return handle;
      }
    }
  } };
  var EmValType = { name: "emscripten::val", fromWireType: function fromWireType(handle) {
    var rv = Emval.toValue(handle);
    __emval_decref(handle);
    return rv;
  }, toWireType: function toWireType(destructors, value) {
    return Emval.toHandle(value);
  }, readValueFromPointer: readPointer, destructorFunction: null };
  var __embind_register_emval = function __embind_register_emval2(rawType) {
    return registerType(rawType, EmValType);
  };
  var floatReadValueFromPointer = function floatReadValueFromPointer2(name, width) {
    switch (width) {
      case 4:
        return function(pointer) {
          return this.fromWireType(HEAPF32[pointer >> 2]);
        };
      case 8:
        return function(pointer) {
          return this.fromWireType(HEAPF64[pointer >> 3]);
        };
      default:
        throw new TypeError("invalid float width (".concat(width, "): ").concat(name));
    }
  };
  var __embind_register_float = function __embind_register_float2(rawType, name, size) {
    name = AsciiToString(name);
    registerType(rawType, { name, fromWireType: function fromWireType(value) {
      return value;
    }, toWireType: function toWireType(destructors, value) {
      if (typeof value != "number" && typeof value != "boolean") {
        throw new TypeError("Cannot convert ".concat(embindRepr(value), " to ").concat(_this5.name));
      }
      return value;
    }, readValueFromPointer: floatReadValueFromPointer(name, size), destructorFunction: null });
  };
  var __embind_register_function = function __embind_register_function2(name, argCount, rawArgTypesAddr, signature, rawInvoker, fn, isAsync, isNonnullReturn) {
    var argTypes = heap32VectorToArray(argCount, rawArgTypesAddr);
    name = AsciiToString(name);
    name = getFunctionName(name);
    rawInvoker = embind__requireFunction(signature, rawInvoker, isAsync);
    exposePublicSymbol(name, function() {
      throwUnboundTypeError("Cannot call ".concat(name, " due to unbound types"), argTypes);
    }, argCount - 1);
    whenDependentTypesAreResolved([], argTypes, function(argTypes2) {
      var invokerArgsArray = [argTypes2[0], null].concat(argTypes2.slice(1));
      replacePublicSymbol(name, craftInvokerFunction(name, invokerArgsArray, null, rawInvoker, fn, isAsync), argCount - 1);
      return [];
    });
  };
  var integerReadValueFromPointer = function integerReadValueFromPointer2(name, width, signed) {
    switch (width) {
      case 1:
        return signed ? function(pointer) {
          return HEAP8[pointer];
        } : function(pointer) {
          return HEAPU8[pointer];
        };
      case 2:
        return signed ? function(pointer) {
          return HEAP16[pointer >> 1];
        } : function(pointer) {
          return HEAPU16[pointer >> 1];
        };
      case 4:
        return signed ? function(pointer) {
          return HEAP32[pointer >> 2];
        } : function(pointer) {
          return HEAPU32[pointer >> 2];
        };
      default:
        throw new TypeError("invalid integer width (".concat(width, "): ").concat(name));
    }
  };
  var assertIntegerRange = function assertIntegerRange2(typeName, value, minRange, maxRange) {
    if (value < minRange || value > maxRange) {
      throw new TypeError('Passing a number "'.concat(embindRepr(value), '" from JS side to C/C++ side to an argument of type "').concat(typeName, '", which is outside the valid range [').concat(minRange, ", ").concat(maxRange, "]!"));
    }
  };
  var __embind_register_integer = function __embind_register_integer2(primitiveType, name, size, minRange, maxRange) {
    name = AsciiToString(name);
    var isUnsignedType = minRange === 0;
    var fromWireType = function fromWireType2(value) {
      return value;
    };
    if (isUnsignedType) {
      var bitshift = 32 - 8 * size;
      fromWireType = function fromWireType2(value) {
        return value << bitshift >>> bitshift;
      };
      maxRange = fromWireType(maxRange);
    }
    registerType(primitiveType, { name, fromWireType, toWireType: function toWireType(destructors, value) {
      if (typeof value != "number" && typeof value != "boolean") {
        throw new TypeError('Cannot convert "'.concat(embindRepr(value), '" to ').concat(name));
      }
      assertIntegerRange(name, value, minRange, maxRange);
      return value;
    }, readValueFromPointer: integerReadValueFromPointer(name, size, minRange !== 0), destructorFunction: null });
  };
  var __embind_register_memory_view = function __embind_register_memory_view2(rawType, dataTypeIndex, name) {
    var typeMapping = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array];
    var TA = typeMapping[dataTypeIndex];
    function decodeMemoryView(handle) {
      var size = HEAPU32[handle >> 2];
      var data = HEAPU32[handle + 4 >> 2];
      return new TA(HEAP8.buffer, data, size);
    }
    name = AsciiToString(name);
    registerType(rawType, { name, fromWireType: decodeMemoryView, readValueFromPointer: decodeMemoryView }, { ignoreDuplicateRegistrations: true });
  };
  var __embind_register_std_string = function __embind_register_std_string2(rawType, name) {
    name = AsciiToString(name);
    var stdStringIsUTF8 = true;
    registerType(rawType, { name, fromWireType: function fromWireType(value) {
      var length = HEAPU32[value >> 2];
      var payload = value + 4;
      var str;
      if (stdStringIsUTF8) {
        str = UTF8ToString(payload, length, true);
      } else {
        str = "";
        for (var i = 0; i < length; ++i) {
          str += String.fromCharCode(HEAPU8[payload + i]);
        }
      }
      _free(value);
      return str;
    }, toWireType: function toWireType(destructors, value) {
      if (value instanceof ArrayBuffer) {
        value = new Uint8Array(value);
      }
      var length;
      var valueIsOfTypeString = typeof value == "string";
      if (!(valueIsOfTypeString || ArrayBuffer.isView(value) && value.BYTES_PER_ELEMENT == 1)) {
        throwBindingError("Cannot pass non-string to std::string");
      }
      if (stdStringIsUTF8 && valueIsOfTypeString) {
        length = lengthBytesUTF8(value);
      } else {
        length = value.length;
      }
      var base = _malloc(4 + length + 1);
      var ptr = base + 4;
      HEAPU32[base >> 2] = length;
      checkInt32(length);
      if (valueIsOfTypeString) {
        if (stdStringIsUTF8) {
          stringToUTF8(value, ptr, length + 1);
        } else {
          for (var i = 0; i < length; ++i) {
            var charCode = value.charCodeAt(i);
            if (charCode > 255) {
              _free(base);
              throwBindingError("String has UTF-16 code units that do not fit in 8 bits");
            }
            HEAPU8[ptr + i] = charCode;
          }
        }
      } else {
        HEAPU8.set(value, ptr);
      }
      if (destructors !== null) {
        destructors.push(_free, base);
      }
      return base;
    }, readValueFromPointer: readPointer, destructorFunction: function destructorFunction(ptr) {
      _free(ptr);
    } });
  };
  var UTF16Decoder = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0;
  var UTF16ToString = function UTF16ToString2(ptr, maxBytesToRead, ignoreNul) {
    assert(ptr % 2 == 0, "Pointer passed to UTF16ToString must be aligned to two bytes!");
    var idx = ptr >> 1;
    var endIdx = findStringEnd(HEAPU16, idx, maxBytesToRead / 2, ignoreNul);
    if (endIdx - idx > 16 && UTF16Decoder) return UTF16Decoder.decode(HEAPU16.subarray(idx, endIdx));
    var str = "";
    for (var i = idx; i < endIdx; ++i) {
      var codeUnit = HEAPU16[i];
      str += String.fromCharCode(codeUnit);
    }
    return str;
  };
  var stringToUTF16 = function stringToUTF162(str, outPtr, maxBytesToWrite) {
    assert(outPtr % 2 == 0, "Pointer passed to stringToUTF16 must be aligned to two bytes!");
    assert(typeof maxBytesToWrite == "number", "stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!");
    maxBytesToWrite !== null && maxBytesToWrite !== void 0 ? maxBytesToWrite : maxBytesToWrite = 2147483647;
    if (maxBytesToWrite < 2) return 0;
    maxBytesToWrite -= 2;
    var startPtr = outPtr;
    var numCharsToWrite = maxBytesToWrite < str.length * 2 ? maxBytesToWrite / 2 : str.length;
    for (var i = 0; i < numCharsToWrite; ++i) {
      var codeUnit = str.charCodeAt(i);
      HEAP16[outPtr >> 1] = codeUnit;
      checkInt16(codeUnit);
      outPtr += 2;
    }
    HEAP16[outPtr >> 1] = 0;
    checkInt16(0);
    return outPtr - startPtr;
  };
  var lengthBytesUTF16 = function lengthBytesUTF162(str) {
    return str.length * 2;
  };
  var UTF32ToString = function UTF32ToString2(ptr, maxBytesToRead, ignoreNul) {
    assert(ptr % 4 == 0, "Pointer passed to UTF32ToString must be aligned to four bytes!");
    var str = "";
    var startIdx = ptr >> 2;
    for (var i = 0; !(i >= maxBytesToRead / 4); i++) {
      var utf32 = HEAPU32[startIdx + i];
      if (!utf32 && !ignoreNul) break;
      str += String.fromCodePoint(utf32);
    }
    return str;
  };
  var stringToUTF32 = function stringToUTF322(str, outPtr, maxBytesToWrite) {
    assert(outPtr % 4 == 0, "Pointer passed to stringToUTF32 must be aligned to four bytes!");
    assert(typeof maxBytesToWrite == "number", "stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!");
    maxBytesToWrite !== null && maxBytesToWrite !== void 0 ? maxBytesToWrite : maxBytesToWrite = 2147483647;
    if (maxBytesToWrite < 4) return 0;
    var startPtr = outPtr;
    var endPtr = startPtr + maxBytesToWrite - 4;
    for (var i = 0; i < str.length; ++i) {
      var codePoint = str.codePointAt(i);
      if (codePoint > 65535) {
        i++;
      }
      HEAP32[outPtr >> 2] = codePoint;
      checkInt32(codePoint);
      outPtr += 4;
      if (outPtr + 4 > endPtr) break;
    }
    HEAP32[outPtr >> 2] = 0;
    checkInt32(0);
    return outPtr - startPtr;
  };
  var lengthBytesUTF32 = function lengthBytesUTF322(str) {
    var len = 0;
    for (var i = 0; i < str.length; ++i) {
      var codePoint = str.codePointAt(i);
      if (codePoint > 65535) {
        i++;
      }
      len += 4;
    }
    return len;
  };
  var __embind_register_std_wstring = function __embind_register_std_wstring2(rawType, charSize, name) {
    name = AsciiToString(name);
    var decodeString, encodeString, lengthBytesUTF;
    if (charSize === 2) {
      decodeString = UTF16ToString;
      encodeString = stringToUTF16;
      lengthBytesUTF = lengthBytesUTF16;
    } else {
      assert(charSize === 4, "only 2-byte and 4-byte strings are currently supported");
      decodeString = UTF32ToString;
      encodeString = stringToUTF32;
      lengthBytesUTF = lengthBytesUTF32;
    }
    registerType(rawType, { name, fromWireType: function fromWireType(value) {
      var length = HEAPU32[value >> 2];
      var str = decodeString(value + 4, length * charSize, true);
      _free(value);
      return str;
    }, toWireType: function toWireType(destructors, value) {
      if (!(typeof value == "string")) {
        throwBindingError("Cannot pass non-string to C++ string type ".concat(name));
      }
      var length = lengthBytesUTF(value);
      var ptr = _malloc(4 + length + charSize);
      HEAPU32[ptr >> 2] = length / charSize;
      checkInt32(length / charSize);
      encodeString(value, ptr + 4, length + charSize);
      if (destructors !== null) {
        destructors.push(_free, ptr);
      }
      return ptr;
    }, readValueFromPointer: readPointer, destructorFunction: function destructorFunction(ptr) {
      _free(ptr);
    } });
  };
  var __embind_register_void = function __embind_register_void2(rawType, name) {
    name = AsciiToString(name);
    registerType(rawType, { isVoid: true, name, fromWireType: function fromWireType() {
      return void 0;
    }, toWireType: function toWireType(destructors, o) {
      return void 0;
    } });
  };
  var runtimeKeepaliveCounter = 0;
  var __emscripten_runtime_keepalive_clear = function __emscripten_runtime_keepalive_clear2() {
    noExitRuntime = false;
    runtimeKeepaliveCounter = 0;
  };
  var emval_methodCallers = [];
  var emval_addMethodCaller = function emval_addMethodCaller2(caller) {
    var id = emval_methodCallers.length;
    emval_methodCallers.push(caller);
    return id;
  };
  var requireRegisteredType = function requireRegisteredType2(rawType, humanName) {
    var impl = registeredTypes[rawType];
    if (void 0 === impl) {
      throwBindingError("".concat(humanName, " has unknown type ").concat(getTypeName(rawType)));
    }
    return impl;
  };
  var emval_lookupTypes = function emval_lookupTypes2(argCount, argTypes) {
    var a = new Array(argCount);
    for (var i = 0; i < argCount; ++i) {
      a[i] = requireRegisteredType(HEAPU32[argTypes + i * 4 >> 2], "parameter ".concat(i));
    }
    return a;
  };
  var emval_returnValue = function emval_returnValue2(toReturnWire, destructorsRef, handle) {
    var destructors = [];
    var result = toReturnWire(destructors, handle);
    if (destructors.length) {
      HEAPU32[destructorsRef >> 2] = Emval.toHandle(destructors);
    }
    return result;
  };
  var emval_symbols = {};
  var getStringOrSymbol = function getStringOrSymbol2(address) {
    var symbol = emval_symbols[address];
    if (symbol === void 0) {
      return AsciiToString(address);
    }
    return symbol;
  };
  var __emval_create_invoker = function __emval_create_invoker2(argCount, argTypesPtr, kind) {
    var GenericWireTypeSize = 8;
    var _emval_lookupTypes = emval_lookupTypes(argCount, argTypesPtr), _emval_lookupTypes2 = _toArray(_emval_lookupTypes), retType = _emval_lookupTypes2[0], argTypes = _arrayLikeToArray(_emval_lookupTypes2).slice(1);
    var toReturnWire = retType.toWireType.bind(retType);
    var argFromPtr = argTypes.map(function(type) {
      return type.readValueFromPointer.bind(type);
    });
    argCount--;
    var captures = { toValue: Emval.toValue };
    var args = argFromPtr.map(function(argFromPtr2, i) {
      var captureName = "argFromPtr".concat(i);
      captures[captureName] = argFromPtr2;
      return "".concat(captureName, "(args").concat(i ? "+" + i * GenericWireTypeSize : "", ")");
    });
    var functionBody;
    switch (kind) {
      case 0:
        functionBody = "toValue(handle)";
        break;
      case 2:
        functionBody = "new (toValue(handle))";
        break;
      case 3:
        functionBody = "";
        break;
      case 1:
        captures["getStringOrSymbol"] = getStringOrSymbol;
        functionBody = "toValue(handle)[getStringOrSymbol(methodName)]";
        break;
    }
    functionBody += "(".concat(args, ")");
    if (!retType.isVoid) {
      captures["toReturnWire"] = toReturnWire;
      captures["emval_returnValue"] = emval_returnValue;
      functionBody = "return emval_returnValue(toReturnWire, destructorsRef, ".concat(functionBody, ")");
    }
    functionBody = "return function (handle, methodName, destructorsRef, args) {\n".concat(functionBody, "\n}");
    var invokerFunction = new Function(Object.keys(captures), functionBody).apply(void 0, _toConsumableArray(Object.values(captures)));
    var functionName = "methodCaller<(".concat(argTypes.map(function(t) {
      return t.name;
    }), ") => ").concat(retType.name, ">");
    return emval_addMethodCaller(createNamedFunction(functionName, invokerFunction));
  };
  var __emval_invoke = function __emval_invoke2(caller, handle, methodName, destructorsRef, args) {
    return emval_methodCallers[caller](handle, methodName, destructorsRef, args);
  };
  var __emval_run_destructors = function __emval_run_destructors2(handle) {
    var destructors = Emval.toValue(handle);
    runDestructors(destructors);
    __emval_decref(handle);
  };
  var isLeapYear = function isLeapYear2(year) {
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  };
  var MONTH_DAYS_LEAP_CUMULATIVE = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335];
  var MONTH_DAYS_REGULAR_CUMULATIVE = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  var ydayFromDate = function ydayFromDate2(date) {
    var leap = isLeapYear(date.getFullYear());
    var monthDaysCumulative = leap ? MONTH_DAYS_LEAP_CUMULATIVE : MONTH_DAYS_REGULAR_CUMULATIVE;
    var yday = monthDaysCumulative[date.getMonth()] + date.getDate() - 1;
    return yday;
  };
  function __localtime_js(time_low, time_high, tmPtr) {
    var time = convertI32PairToI53Checked(time_low, time_high);
    var date = new Date(time * 1e3);
    HEAP32[tmPtr >> 2] = date.getSeconds();
    checkInt32(date.getSeconds());
    HEAP32[tmPtr + 4 >> 2] = date.getMinutes();
    checkInt32(date.getMinutes());
    HEAP32[tmPtr + 8 >> 2] = date.getHours();
    checkInt32(date.getHours());
    HEAP32[tmPtr + 12 >> 2] = date.getDate();
    checkInt32(date.getDate());
    HEAP32[tmPtr + 16 >> 2] = date.getMonth();
    checkInt32(date.getMonth());
    HEAP32[tmPtr + 20 >> 2] = date.getFullYear() - 1900;
    checkInt32(date.getFullYear() - 1900);
    HEAP32[tmPtr + 24 >> 2] = date.getDay();
    checkInt32(date.getDay());
    var yday = ydayFromDate(date) | 0;
    HEAP32[tmPtr + 28 >> 2] = yday;
    checkInt32(yday);
    HEAP32[tmPtr + 36 >> 2] = -(date.getTimezoneOffset() * 60);
    checkInt32(-(date.getTimezoneOffset() * 60));
    var start = new Date(date.getFullYear(), 0, 1);
    var summerOffset = new Date(date.getFullYear(), 6, 1).getTimezoneOffset();
    var winterOffset = start.getTimezoneOffset();
    var dst = (summerOffset != winterOffset && date.getTimezoneOffset() == Math.min(winterOffset, summerOffset)) | 0;
    HEAP32[tmPtr + 32 >> 2] = dst;
    checkInt32(dst);
  }
  var timers = {};
  var handleException = function handleException2(e) {
    if (e instanceof ExitStatus || e == "unwind") {
      return EXITSTATUS;
    }
    checkStackCookie();
    if (e instanceof WebAssembly.RuntimeError) {
      if (_emscripten_stack_get_current() <= 0) {
        err("Stack overflow detected.  You can try increasing -sSTACK_SIZE (currently set to 65536)");
      }
    }
    quit_(1, e);
  };
  var keepRuntimeAlive = function keepRuntimeAlive2() {
    return noExitRuntime || runtimeKeepaliveCounter > 0;
  };
  var _proc_exit = function _proc_exit2(code) {
    EXITSTATUS = code;
    if (!keepRuntimeAlive()) {
      var _Module$onExit;
      (_Module$onExit = Module["onExit"]) === null || _Module$onExit === void 0 || _Module$onExit.call(Module, code);
      ABORT = true;
    }
    quit_(code, new ExitStatus(code));
  };
  var exitJS = function exitJS2(status, implicit) {
    EXITSTATUS = status;
    checkUnflushedContent();
    if (keepRuntimeAlive() && !implicit) {
      var _readyPromiseReject2;
      var msg = "program exited (with status: ".concat(status, "), but keepRuntimeAlive() is set (counter=").concat(runtimeKeepaliveCounter, ") due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)");
      (_readyPromiseReject2 = readyPromiseReject) === null || _readyPromiseReject2 === void 0 || _readyPromiseReject2(msg);
      err(msg);
    }
    _proc_exit(status);
  };
  var _exit = exitJS;
  var maybeExit = function maybeExit2() {
    if (!keepRuntimeAlive()) {
      try {
        _exit(EXITSTATUS);
      } catch (e) {
        handleException(e);
      }
    }
  };
  var callUserCallback = function callUserCallback2(func) {
    if (ABORT) {
      err("user callback triggered after runtime exited or application aborted.  Ignoring.");
      return;
    }
    try {
      return func();
    } catch (e) {
      handleException(e);
    } finally {
      maybeExit();
    }
  };
  var _emscripten_get_now = function _emscripten_get_now2() {
    return performance.now();
  };
  var __setitimer_js = function __setitimer_js2(which, timeout_ms) {
    if (timers[which]) {
      clearTimeout(timers[which].id);
      delete timers[which];
    }
    if (!timeout_ms) return 0;
    var id = setTimeout(function() {
      assert(which in timers);
      delete timers[which];
      callUserCallback(function() {
        return __emscripten_timeout(which, _emscripten_get_now());
      });
    }, timeout_ms);
    timers[which] = { id, timeout_ms };
    return 0;
  };
  var __tzset_js = function __tzset_js2(timezone, daylight, std_name, dst_name) {
    var currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    var winter = new Date(currentYear, 0, 1);
    var summer = new Date(currentYear, 6, 1);
    var winterOffset = winter.getTimezoneOffset();
    var summerOffset = summer.getTimezoneOffset();
    var stdTimezoneOffset = Math.max(winterOffset, summerOffset);
    HEAPU32[timezone >> 2] = stdTimezoneOffset * 60;
    HEAP32[daylight >> 2] = Number(winterOffset != summerOffset);
    checkInt32(Number(winterOffset != summerOffset));
    var extractZone = function extractZone2(timezoneOffset) {
      var sign = timezoneOffset >= 0 ? "-" : "+";
      var absOffset = Math.abs(timezoneOffset);
      var hours = String(Math.floor(absOffset / 60)).padStart(2, "0");
      var minutes = String(absOffset % 60).padStart(2, "0");
      return "UTC".concat(sign).concat(hours).concat(minutes);
    };
    var winterName = extractZone(winterOffset);
    var summerName = extractZone(summerOffset);
    assert(winterName);
    assert(summerName);
    assert(lengthBytesUTF8(winterName) <= 16, "timezone name truncated to fit in TZNAME_MAX (".concat(winterName, ")"));
    assert(lengthBytesUTF8(summerName) <= 16, "timezone name truncated to fit in TZNAME_MAX (".concat(summerName, ")"));
    if (summerOffset < winterOffset) {
      stringToUTF8(winterName, std_name, 17);
      stringToUTF8(summerName, dst_name, 17);
    } else {
      stringToUTF8(winterName, dst_name, 17);
      stringToUTF8(summerName, std_name, 17);
    }
  };
  var _emscripten_date_now = function _emscripten_date_now2() {
    return Date.now();
  };
  var nowIsMonotonic = 1;
  var checkWasiClock = function checkWasiClock2(clock_id) {
    return clock_id >= 0 && clock_id <= 3;
  };
  function _clock_time_get(clk_id, ignored_precision_low, ignored_precision_high, ptime) {
    var ignored_precision = convertI32PairToI53Checked(ignored_precision_low, ignored_precision_high);
    if (!checkWasiClock(clk_id)) {
      return 28;
    }
    var now;
    if (clk_id === 0) {
      now = _emscripten_date_now();
    } else if (nowIsMonotonic) {
      now = _emscripten_get_now();
    } else {
      return 52;
    }
    var nsec = Math.round(now * 1e3 * 1e3);
    tempI64 = [nsec >>> 0, (tempDouble = nsec, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[ptime >> 2] = tempI64[0], HEAP32[ptime + 4 >> 2] = tempI64[1];
    checkInt64(nsec);
    return 0;
  }
  var getHeapMax = function getHeapMax2() {
    return 2147483648;
  };
  var alignMemory = function alignMemory2(size, alignment) {
    assert(alignment, "alignment argument is required");
    return Math.ceil(size / alignment) * alignment;
  };
  var growMemory = function growMemory2(size) {
    var oldHeapSize = wasmMemory.buffer.byteLength;
    var pages = (size - oldHeapSize + 65535) / 65536 | 0;
    try {
      wasmMemory.grow(pages);
      updateMemoryViews();
      return 1;
    } catch (e) {
      err("growMemory: Attempted to grow heap from ".concat(oldHeapSize, " bytes to ").concat(size, " bytes, but got error: ").concat(e));
    }
  };
  var _emscripten_resize_heap = function _emscripten_resize_heap2(requestedSize) {
    var oldSize = HEAPU8.length;
    requestedSize >>>= 0;
    assert(requestedSize > oldSize);
    var maxHeapSize = getHeapMax();
    if (requestedSize > maxHeapSize) {
      err("Cannot enlarge memory, requested ".concat(requestedSize, " bytes, but the limit is ").concat(maxHeapSize, " bytes!"));
      return false;
    }
    for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
      var overGrownHeapSize = oldSize * (1 + 0.2 / cutDown);
      overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
      var newSize = Math.min(maxHeapSize, alignMemory(Math.max(requestedSize, overGrownHeapSize), 65536));
      var t0 = _emscripten_get_now();
      var replacement = growMemory(newSize);
      var t1 = _emscripten_get_now();
      dbg("Heap resize call from ".concat(oldSize, " to ").concat(newSize, " took ").concat(t1 - t0, " msecs. Success: ").concat(!!replacement));
      if (replacement) {
        return true;
      }
    }
    err("Failed to grow the heap from ".concat(oldSize, " bytes to ").concat(newSize, " bytes, not enough memory!"));
    return false;
  };
  var ENV = {};
  var getExecutableName = function getExecutableName2() {
    return thisProgram || "./this.program";
  };
  var _getEnvStrings = function getEnvStrings() {
    if (!_getEnvStrings.strings) {
      var _globalThis$navigator, _globalThis$navigator2;
      var lang = ((_globalThis$navigator = (_globalThis$navigator2 = globalThis.navigator) === null || _globalThis$navigator2 === void 0 ? void 0 : _globalThis$navigator2.language) !== null && _globalThis$navigator !== void 0 ? _globalThis$navigator : "C").replace("-", "_") + ".UTF-8";
      var env = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: lang, _: getExecutableName() };
      for (var x in ENV) {
        if (ENV[x] === void 0) delete env[x];
        else env[x] = ENV[x];
      }
      var strings = [];
      for (var x in env) {
        strings.push("".concat(x, "=").concat(env[x]));
      }
      _getEnvStrings.strings = strings;
    }
    return _getEnvStrings.strings;
  };
  var _environ_get = function _environ_get2(__environ, environ_buf) {
    var bufSize = 0;
    var envp = 0;
    var _iterator9 = _createForOfIteratorHelper(_getEnvStrings()), _step9;
    try {
      for (_iterator9.s(); !(_step9 = _iterator9.n()).done; ) {
        var string = _step9.value;
        var ptr = environ_buf + bufSize;
        HEAPU32[__environ + envp >> 2] = ptr;
        bufSize += stringToUTF8(string, ptr, Infinity) + 1;
        envp += 4;
      }
    } catch (err2) {
      _iterator9.e(err2);
    } finally {
      _iterator9.f();
    }
    return 0;
  };
  var _environ_sizes_get = function _environ_sizes_get2(penviron_count, penviron_buf_size) {
    var strings = _getEnvStrings();
    HEAPU32[penviron_count >> 2] = strings.length;
    checkInt32(strings.length);
    var bufSize = 0;
    var _iterator0 = _createForOfIteratorHelper(strings), _step0;
    try {
      for (_iterator0.s(); !(_step0 = _iterator0.n()).done; ) {
        var string = _step0.value;
        bufSize += lengthBytesUTF8(string) + 1;
      }
    } catch (err2) {
      _iterator0.e(err2);
    } finally {
      _iterator0.f();
    }
    HEAPU32[penviron_buf_size >> 2] = bufSize;
    checkInt32(bufSize);
    return 0;
  };
  function _fd_close(fd) {
    try {
      var stream = SYSCALLS.getStreamFromFD(fd);
      FS.close(stream);
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return e.errno;
    }
  }
  function _fd_fdstat_get(fd, pbuf) {
    try {
      var rightsBase = 0;
      var rightsInheriting = 0;
      var flags = 0;
      {
        var stream = SYSCALLS.getStreamFromFD(fd);
        var type = stream.tty ? 2 : FS.isDir(stream.mode) ? 3 : FS.isLink(stream.mode) ? 7 : 4;
      }
      HEAP8[pbuf] = type;
      checkInt8(type);
      HEAP16[pbuf + 2 >> 1] = flags;
      checkInt16(flags);
      tempI64 = [rightsBase >>> 0, (tempDouble = rightsBase, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[pbuf + 8 >> 2] = tempI64[0], HEAP32[pbuf + 12 >> 2] = tempI64[1];
      checkInt64(rightsBase);
      tempI64 = [rightsInheriting >>> 0, (tempDouble = rightsInheriting, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[pbuf + 16 >> 2] = tempI64[0], HEAP32[pbuf + 20 >> 2] = tempI64[1];
      checkInt64(rightsInheriting);
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return e.errno;
    }
  }
  var doReadv = function doReadv2(stream, iov, iovcnt, offset) {
    var ret = 0;
    for (var i = 0; i < iovcnt; i++) {
      var ptr = HEAPU32[iov >> 2];
      var len = HEAPU32[iov + 4 >> 2];
      iov += 8;
      var curr = FS.read(stream, HEAP8, ptr, len, offset);
      if (curr < 0) return -1;
      ret += curr;
      if (curr < len) break;
      if (typeof offset != "undefined") {
        offset += curr;
      }
    }
    return ret;
  };
  function _fd_read(fd, iov, iovcnt, pnum) {
    try {
      var stream = SYSCALLS.getStreamFromFD(fd);
      var num = doReadv(stream, iov, iovcnt);
      HEAPU32[pnum >> 2] = num;
      checkInt32(num);
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return e.errno;
    }
  }
  function _fd_seek(fd, offset_low, offset_high, whence, newOffset) {
    var offset = convertI32PairToI53Checked(offset_low, offset_high);
    try {
      if (isNaN(offset)) return 61;
      var stream = SYSCALLS.getStreamFromFD(fd);
      FS.llseek(stream, offset, whence);
      tempI64 = [stream.position >>> 0, (tempDouble = stream.position, +Math.abs(tempDouble) >= 1 ? tempDouble > 0 ? +Math.floor(tempDouble / 4294967296) >>> 0 : ~~+Math.ceil((tempDouble - +(~~tempDouble >>> 0)) / 4294967296) >>> 0 : 0)], HEAP32[newOffset >> 2] = tempI64[0], HEAP32[newOffset + 4 >> 2] = tempI64[1];
      checkInt64(stream.position);
      if (stream.getdents && offset === 0 && whence === 0) stream.getdents = null;
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return e.errno;
    }
  }
  function _fd_sync(fd) {
    try {
      var _stream$stream_ops3, _stream$stream_ops3$f;
      var stream = SYSCALLS.getStreamFromFD(fd);
      var rtn = (_stream$stream_ops3 = stream.stream_ops) === null || _stream$stream_ops3 === void 0 || (_stream$stream_ops3$f = _stream$stream_ops3.fsync) === null || _stream$stream_ops3$f === void 0 ? void 0 : _stream$stream_ops3$f.call(_stream$stream_ops3, stream);
      return rtn;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return e.errno;
    }
  }
  var doWritev = function doWritev2(stream, iov, iovcnt, offset) {
    var ret = 0;
    for (var i = 0; i < iovcnt; i++) {
      var ptr = HEAPU32[iov >> 2];
      var len = HEAPU32[iov + 4 >> 2];
      iov += 8;
      var curr = FS.write(stream, HEAP8, ptr, len, offset);
      if (curr < 0) return -1;
      ret += curr;
      if (curr < len) {
        break;
      }
      if (typeof offset != "undefined") {
        offset += curr;
      }
    }
    return ret;
  };
  function _fd_write(fd, iov, iovcnt, pnum) {
    try {
      var stream = SYSCALLS.getStreamFromFD(fd);
      var num = doWritev(stream, iov, iovcnt);
      HEAPU32[pnum >> 2] = num;
      checkInt32(num);
      return 0;
    } catch (e) {
      if (typeof FS == "undefined" || !(e.name === "ErrnoError")) throw e;
      return e.errno;
    }
  }
  var _random_get = function _random_get2(buffer, size) {
    return _randomFill(HEAPU8.subarray(buffer, buffer + size));
  };
  var getCFunc = function getCFunc2(ident) {
    var func = Module["_" + ident];
    assert(func, "Cannot call unknown function ".concat(ident, ", make sure it is exported"));
    return func;
  };
  var writeArrayToMemory = function writeArrayToMemory2(array, buffer) {
    assert(array.length >= 0, "writeArrayToMemory array must have a length (should be an array or typed array)");
    HEAP8.set(array, buffer);
  };
  var stringToUTF8OnStack = function stringToUTF8OnStack2(str) {
    var size = lengthBytesUTF8(str) + 1;
    var ret = stackAlloc(size);
    stringToUTF8(str, ret, size);
    return ret;
  };
  var ccall = function ccall2(ident, returnType, argTypes, args, opts) {
    var toC = { string: function string(str) {
      var ret2 = 0;
      if (str !== null && str !== void 0 && str !== 0) {
        ret2 = stringToUTF8OnStack(str);
      }
      return ret2;
    }, array: function array(arr) {
      var ret2 = stackAlloc(arr.length);
      writeArrayToMemory(arr, ret2);
      return ret2;
    } };
    function convertReturnValue(ret2) {
      if (returnType === "string") {
        return UTF8ToString(ret2);
      }
      if (returnType === "boolean") return Boolean(ret2);
      return ret2;
    }
    var func = getCFunc(ident);
    var cArgs = [];
    var stack = 0;
    assert(returnType !== "array", 'Return type should not be "array".');
    if (args) {
      for (var i = 0; i < args.length; i++) {
        var converter = toC[argTypes[i]];
        if (converter) {
          if (stack === 0) stack = stackSave();
          cArgs[i] = converter(args[i]);
        } else {
          cArgs[i] = args[i];
        }
      }
    }
    var ret = func.apply(void 0, cArgs);
    function onDone(ret2) {
      if (stack !== 0) stackRestore(stack);
      return convertReturnValue(ret2);
    }
    ret = onDone(ret);
    return ret;
  };
  var cwrap = function cwrap2(ident, returnType, argTypes, opts) {
    return function() {
      for (var _len5 = arguments.length, args = new Array(_len5), _key5 = 0; _key5 < _len5; _key5++) {
        args[_key5] = arguments[_key5];
      }
      return ccall(ident, returnType, argTypes, args, opts);
    };
  };
  var FS_createPath = function FS_createPath2() {
    return FS.createPath.apply(FS, arguments);
  };
  var FS_unlink = function FS_unlink2() {
    return FS.unlink.apply(FS, arguments);
  };
  var FS_createLazyFile = function FS_createLazyFile2() {
    return FS.createLazyFile.apply(FS, arguments);
  };
  var FS_createDevice = function FS_createDevice2() {
    return FS.createDevice.apply(FS, arguments);
  };
  FS.createPreloadedFile = FS_createPreloadedFile;
  FS.preloadFile = FS_preloadFile;
  FS.staticInit();
  init_ClassHandle();
  init_RegisteredPointer();
  assert(emval_handles.length === 5 * 2);
  {
    if (Module["noExitRuntime"]) noExitRuntime = Module["noExitRuntime"];
    if (Module["preloadPlugins"]) preloadPlugins = Module["preloadPlugins"];
    if (Module["print"]) out = Module["print"];
    if (Module["printErr"]) err = Module["printErr"];
    if (Module["wasmBinary"]) wasmBinary = Module["wasmBinary"];
    checkIncomingModuleAPI();
    if (Module["arguments"]) arguments_ = Module["arguments"];
    if (Module["thisProgram"]) thisProgram = Module["thisProgram"];
    assert(typeof Module["memoryInitializerPrefixURL"] == "undefined", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead");
    assert(typeof Module["pthreadMainPrefixURL"] == "undefined", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead");
    assert(typeof Module["cdInitializerPrefixURL"] == "undefined", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead");
    assert(typeof Module["filePackagePrefixURL"] == "undefined", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead");
    assert(typeof Module["read"] == "undefined", "Module.read option was removed");
    assert(typeof Module["readAsync"] == "undefined", "Module.readAsync option was removed (modify readAsync in JS)");
    assert(typeof Module["readBinary"] == "undefined", "Module.readBinary option was removed (modify readBinary in JS)");
    assert(typeof Module["setWindowTitle"] == "undefined", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)");
    assert(typeof Module["TOTAL_MEMORY"] == "undefined", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY");
    assert(typeof Module["ENVIRONMENT"] == "undefined", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)");
    assert(typeof Module["STACK_SIZE"] == "undefined", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time");
    assert(typeof Module["wasmMemory"] == "undefined", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally");
    assert(typeof Module["INITIAL_MEMORY"] == "undefined", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically");
    if (Module["preInit"]) {
      if (typeof Module["preInit"] == "function") Module["preInit"] = [Module["preInit"]];
      while (Module["preInit"].length > 0) {
        Module["preInit"].shift()();
      }
    }
    consumedModuleProp("preInit");
  }
  Module["addRunDependency"] = addRunDependency;
  Module["removeRunDependency"] = removeRunDependency;
  Module["ccall"] = ccall;
  Module["cwrap"] = cwrap;
  Module["decrementExceptionRefcount"] = decrementExceptionRefcount;
  Module["getExceptionMessage"] = getExceptionMessage;
  Module["FS_preloadFile"] = FS_preloadFile;
  Module["FS_unlink"] = FS_unlink;
  Module["FS_createPath"] = FS_createPath;
  Module["FS_createDevice"] = FS_createDevice;
  Module["FS_createDataFile"] = FS_createDataFile;
  Module["FS_createLazyFile"] = FS_createLazyFile;
  var missingLibrarySymbols = ["writeI53ToI64", "writeI53ToI64Clamped", "writeI53ToI64Signaling", "writeI53ToU64Clamped", "writeI53ToU64Signaling", "readI53FromU64", "convertI32PairToI53", "convertU32PairToI53", "getTempRet0", "zeroMemory", "withStackSave", "inetPton4", "inetNtop4", "inetPton6", "inetNtop6", "readSockaddr", "writeSockaddr", "readEmAsmArgs", "jstoi_q", "autoResumeAudioContext", "runtimeKeepalivePush", "runtimeKeepalivePop", "asmjsMangle", "HandleAllocator", "addOnInit", "addOnPostCtor", "addOnPreMain", "addOnExit", "STACK_SIZE", "STACK_ALIGN", "POINTER_SIZE", "ASSERTIONS", "convertJsFunctionToWasm", "getEmptyTableSlot", "updateTableMap", "getFunctionAddress", "addFunction", "removeFunction", "intArrayToString", "stringToAscii", "stringToNewUTF8", "registerKeyEventCallback", "maybeCStringToJsString", "findEventTarget", "getBoundingClientRect", "fillMouseEventData", "registerMouseEventCallback", "registerWheelEventCallback", "registerUiEventCallback", "registerFocusEventCallback", "fillDeviceOrientationEventData", "registerDeviceOrientationEventCallback", "fillDeviceMotionEventData", "registerDeviceMotionEventCallback", "screenOrientation", "fillOrientationChangeEventData", "registerOrientationChangeEventCallback", "fillFullscreenChangeEventData", "registerFullscreenChangeEventCallback", "JSEvents_requestFullscreen", "JSEvents_resizeCanvasForFullscreen", "registerRestoreOldStyle", "hideEverythingExceptGivenElement", "restoreHiddenElements", "setLetterbox", "softFullscreenResizeWebGLRenderTarget", "doRequestFullscreen", "fillPointerlockChangeEventData", "registerPointerlockChangeEventCallback", "registerPointerlockErrorEventCallback", "requestPointerLock", "fillVisibilityChangeEventData", "registerVisibilityChangeEventCallback", "registerTouchEventCallback", "fillGamepadEventData", "registerGamepadEventCallback", "registerBeforeUnloadEventCallback", "fillBatteryEventData", "registerBatteryEventCallback", "setCanvasElementSize", "getCanvasElementSize", "jsStackTrace", "getCallstack", "convertPCtoSourceLocation", "wasiRightsToMuslOFlags", "wasiOFlagsToMuslOFlags", "safeSetTimeout", "setImmediateWrapped", "safeRequestAnimationFrame", "clearImmediateWrapped", "registerPostMainLoop", "registerPreMainLoop", "getPromise", "makePromise", "idsToPromises", "makePromiseCallback", "incrementUncaughtExceptionCount", "decrementUncaughtExceptionCount", "Browser_asyncPrepareDataCounter", "arraySum", "addDays", "getSocketFromFD", "getSocketAddress", "FS_mkdirTree", "_setNetworkCallback", "heapObjectForWebGLType", "toTypedArrayIndex", "webgl_enable_ANGLE_instanced_arrays", "webgl_enable_OES_vertex_array_object", "webgl_enable_WEBGL_draw_buffers", "webgl_enable_WEBGL_multi_draw", "webgl_enable_EXT_polygon_offset_clamp", "webgl_enable_EXT_clip_control", "webgl_enable_WEBGL_polygon_mode", "emscriptenWebGLGet", "computeUnpackAlignedImageSize", "colorChannelsInGlTextureFormat", "emscriptenWebGLGetTexPixelData", "emscriptenWebGLGetUniform", "webglGetUniformLocation", "webglPrepareUniformLocationsBeforeFirstUse", "webglGetLeftBracePos", "emscriptenWebGLGetVertexAttrib", "__glGetActiveAttribOrUniform", "writeGLArray", "registerWebGlEventCallback", "runAndAbortIfError", "ALLOC_NORMAL", "ALLOC_STACK", "allocate", "writeStringToMemory", "writeAsciiToMemory", "allocateUTF8", "allocateUTF8OnStack", "demangle", "stackTrace", "getNativeTypeSize", "getFunctionArgsName", "createJsInvokerSignature", "getEnumValueType", "PureVirtualError", "registerInheritedInstance", "unregisterInheritedInstance", "getInheritedInstanceCount", "getLiveInheritedInstances", "enumReadValueFromPointer", "installIndexedIterator", "setDelayFunction", "validateThis", "count_emval_handles", "isCppExceptionObject"];
  missingLibrarySymbols.forEach(missingLibrarySymbol);
  var unexportedSymbols = ["run", "out", "err", "callMain", "abort", "wasmExports", "writeStackCookie", "checkStackCookie", "readI53FromI64", "convertI32PairToI53Checked", "HEAP8", "HEAPU8", "HEAP16", "HEAPU16", "HEAP32", "HEAPU32", "HEAPF64", "stackSave", "stackRestore", "stackAlloc", "setTempRet0", "createNamedFunction", "ptrToString", "exitJS", "getHeapMax", "growMemory", "ENV", "setStackLimits", "ERRNO_CODES", "strError", "DNS", "Protocols", "Sockets", "timers", "warnOnce", "readEmAsmArgsArray", "getExecutableName", "dynCallLegacy", "getDynCaller", "dynCall", "handleException", "keepRuntimeAlive", "callUserCallback", "maybeExit", "asyncLoad", "alignMemory", "mmapAlloc", "wasmTable", "wasmMemory", "getUniqueRunDependency", "noExitRuntime", "addOnPreRun", "addOnPostRun", "freeTableIndexes", "functionsInTableMap", "setValue", "getValue", "PATH", "PATH_FS", "UTF8Decoder", "UTF8ArrayToString", "UTF8ToString", "stringToUTF8Array", "stringToUTF8", "lengthBytesUTF8", "intArrayFromString", "AsciiToString", "UTF16Decoder", "UTF16ToString", "stringToUTF16", "lengthBytesUTF16", "UTF32ToString", "stringToUTF32", "lengthBytesUTF32", "stringToUTF8OnStack", "writeArrayToMemory", "JSEvents", "specialHTMLTargets", "findCanvasEventTarget", "currentFullscreenStrategy", "restoreOldWindowedStyle", "UNWIND_CACHE", "ExitStatus", "getEnvStrings", "checkWasiClock", "doReadv", "doWritev", "initRandomFill", "randomFill", "emSetImmediate", "emClearImmediate_deps", "emClearImmediate", "promiseMap", "uncaughtExceptionCount", "exceptionLast", "exceptionCaught", "ExceptionInfo", "findMatchingCatch", "getExceptionMessageCommon", "incrementExceptionRefcount", "Browser", "requestFullscreen", "requestFullScreen", "setCanvasSize", "getUserMedia", "createContext", "getPreloadedImageData__data", "wget", "MONTH_DAYS_REGULAR", "MONTH_DAYS_LEAP", "MONTH_DAYS_REGULAR_CUMULATIVE", "MONTH_DAYS_LEAP_CUMULATIVE", "isLeapYear", "ydayFromDate", "SYSCALLS", "preloadPlugins", "FS_createPreloadedFile", "FS_modeStringToFlags", "FS_getMode", "FS_fileDataToTypedArray", "FS_stdin_getChar_buffer", "FS_stdin_getChar", "FS_readFile", "FS", "FS_root", "FS_mounts", "FS_devices", "FS_streams", "FS_nextInode", "FS_nameTable", "FS_currentPath", "FS_initialized", "FS_ignorePermissions", "FS_filesystems", "FS_syncFSRequests", "FS_lookupPath", "FS_getPath", "FS_hashName", "FS_hashAddNode", "FS_hashRemoveNode", "FS_lookupNode", "FS_createNode", "FS_destroyNode", "FS_isRoot", "FS_isMountpoint", "FS_isFile", "FS_isDir", "FS_isLink", "FS_isChrdev", "FS_isBlkdev", "FS_isFIFO", "FS_isSocket", "FS_flagsToPermissionString", "FS_nodePermissions", "FS_mayLookup", "FS_mayCreate", "FS_mayDelete", "FS_mayOpen", "FS_checkOpExists", "FS_nextfd", "FS_getStreamChecked", "FS_getStream", "FS_createStream", "FS_closeStream", "FS_dupStream", "FS_doSetAttr", "FS_chrdev_stream_ops", "FS_major", "FS_minor", "FS_makedev", "FS_registerDevice", "FS_getDevice", "FS_getMounts", "FS_syncfs", "FS_mount", "FS_unmount", "FS_lookup", "FS_mknod", "FS_statfs", "FS_statfsStream", "FS_statfsNode", "FS_create", "FS_mkdir", "FS_mkdev", "FS_symlink", "FS_rename", "FS_rmdir", "FS_readdir", "FS_readlink", "FS_stat", "FS_fstat", "FS_lstat", "FS_doChmod", "FS_chmod", "FS_lchmod", "FS_fchmod", "FS_doChown", "FS_chown", "FS_lchown", "FS_fchown", "FS_doTruncate", "FS_truncate", "FS_ftruncate", "FS_utime", "FS_open", "FS_close", "FS_isClosed", "FS_llseek", "FS_read", "FS_write", "FS_mmap", "FS_msync", "FS_ioctl", "FS_writeFile", "FS_cwd", "FS_chdir", "FS_createDefaultDirectories", "FS_createDefaultDevices", "FS_createSpecialDirectories", "FS_createStandardStreams", "FS_staticInit", "FS_init", "FS_quit", "FS_findObject", "FS_analyzePath", "FS_createFile", "FS_forceLoadFile", "MEMFS", "TTY", "PIPEFS", "SOCKFS", "tempFixedLengthArray", "miniTempWebGLFloatBuffers", "miniTempWebGLIntBuffers", "GL", "AL", "GLUT", "EGL", "GLEW", "IDBStore", "SDL", "SDL_gfx", "print", "printErr", "jstoi_s", "InternalError", "BindingError", "throwInternalError", "throwBindingError", "registeredTypes", "awaitingDependencies", "typeDependencies", "tupleRegistrations", "structRegistrations", "sharedRegisterType", "whenDependentTypesAreResolved", "getTypeName", "getFunctionName", "heap32VectorToArray", "requireRegisteredType", "usesDestructorStack", "checkArgCount", "getRequiredArgCount", "createJsInvoker", "UnboundTypeError", "EmValType", "EmValOptionalType", "throwUnboundTypeError", "ensureOverloadTable", "exposePublicSymbol", "replacePublicSymbol", "embindRepr", "registeredInstances", "getBasestPointer", "getInheritedInstance", "registeredPointers", "registerType", "integerReadValueFromPointer", "floatReadValueFromPointer", "assertIntegerRange", "readPointer", "runDestructors", "craftInvokerFunction", "embind__requireFunction", "genericPointerToWireType", "constNoSmartPtrRawPointerToWireType", "nonConstNoSmartPtrRawPointerToWireType", "init_RegisteredPointer", "RegisteredPointer", "RegisteredPointer_fromWireType", "runDestructor", "releaseClassHandle", "finalizationRegistry", "detachFinalizer_deps", "detachFinalizer", "attachFinalizer", "makeClassHandle", "init_ClassHandle", "ClassHandle", "throwInstanceAlreadyDeleted", "deletionQueue", "flushPendingDeletes", "delayFunction", "RegisteredClass", "shallowCopyInternalPointer", "downcastPointer", "upcastPointer", "char_0", "char_9", "makeLegalFunctionName", "emval_freelist", "emval_exception_decrefs", "emval_handles", "emval_symbols", "getStringOrSymbol", "Emval", "emval_returnValue", "emval_lookupTypes", "emval_methodCallers", "emval_addMethodCaller"];
  unexportedSymbols.forEach(unexportedRuntimeSymbol);
  function checkIncomingModuleAPI() {
    ignoredModuleProp("fetchSettings");
    ignoredModuleProp("logReadFiles");
    ignoredModuleProp("loadSplitModule");
    ignoredModuleProp("onMalloc");
    ignoredModuleProp("onRealloc");
    ignoredModuleProp("onFree");
    ignoredModuleProp("onSbrkGrow");
  }
  var ___getTypeName = makeInvalidEarlyAccess("___getTypeName");
  var _malloc = makeInvalidEarlyAccess("_malloc");
  var _free = makeInvalidEarlyAccess("_free");
  var _strerror = makeInvalidEarlyAccess("_strerror");
  var _fflush = makeInvalidEarlyAccess("_fflush");
  var _emscripten_stack_get_end = makeInvalidEarlyAccess("_emscripten_stack_get_end");
  var _emscripten_stack_get_base = makeInvalidEarlyAccess("_emscripten_stack_get_base");
  var __emscripten_timeout = makeInvalidEarlyAccess("__emscripten_timeout");
  var _setThrew = makeInvalidEarlyAccess("_setThrew");
  var __emscripten_tempret_set = makeInvalidEarlyAccess("__emscripten_tempret_set");
  var _emscripten_stack_init = makeInvalidEarlyAccess("_emscripten_stack_init");
  var _emscripten_stack_get_free = makeInvalidEarlyAccess("_emscripten_stack_get_free");
  var __emscripten_stack_restore = makeInvalidEarlyAccess("__emscripten_stack_restore");
  var __emscripten_stack_alloc = makeInvalidEarlyAccess("__emscripten_stack_alloc");
  var _emscripten_stack_get_current = makeInvalidEarlyAccess("_emscripten_stack_get_current");
  var ___cxa_decrement_exception_refcount = makeInvalidEarlyAccess("___cxa_decrement_exception_refcount");
  var ___cxa_increment_exception_refcount = makeInvalidEarlyAccess("___cxa_increment_exception_refcount");
  var ___get_exception_message = makeInvalidEarlyAccess("___get_exception_message");
  var ___cxa_can_catch = makeInvalidEarlyAccess("___cxa_can_catch");
  var ___cxa_get_exception_ptr = makeInvalidEarlyAccess("___cxa_get_exception_ptr");
  var ___set_stack_limits = Module["___set_stack_limits"] = makeInvalidEarlyAccess("___set_stack_limits");
  var dynCall_iiiij = makeInvalidEarlyAccess("dynCall_iiiij");
  var dynCall_iij = makeInvalidEarlyAccess("dynCall_iij");
  var dynCall_iijii = makeInvalidEarlyAccess("dynCall_iijii");
  var dynCall_iiji = makeInvalidEarlyAccess("dynCall_iiji");
  var dynCall_jiji = makeInvalidEarlyAccess("dynCall_jiji");
  var dynCall_viijii = makeInvalidEarlyAccess("dynCall_viijii");
  var dynCall_jiiii = makeInvalidEarlyAccess("dynCall_jiiii");
  var dynCall_iiiiij = makeInvalidEarlyAccess("dynCall_iiiiij");
  var dynCall_iiiiijj = makeInvalidEarlyAccess("dynCall_iiiiijj");
  var dynCall_iiiiiijj = makeInvalidEarlyAccess("dynCall_iiiiiijj");
  var memory = makeInvalidEarlyAccess("memory");
  var __indirect_function_table = makeInvalidEarlyAccess("__indirect_function_table");
  var wasmMemory = makeInvalidEarlyAccess("wasmMemory");
  var wasmTable = makeInvalidEarlyAccess("wasmTable");
  function assignWasmExports(wasmExports2) {
    assert(typeof wasmExports2["__getTypeName"] != "undefined", "missing Wasm export: __getTypeName");
    assert(typeof wasmExports2["malloc"] != "undefined", "missing Wasm export: malloc");
    assert(typeof wasmExports2["free"] != "undefined", "missing Wasm export: free");
    assert(typeof wasmExports2["strerror"] != "undefined", "missing Wasm export: strerror");
    assert(typeof wasmExports2["fflush"] != "undefined", "missing Wasm export: fflush");
    assert(typeof wasmExports2["emscripten_stack_get_end"] != "undefined", "missing Wasm export: emscripten_stack_get_end");
    assert(typeof wasmExports2["emscripten_stack_get_base"] != "undefined", "missing Wasm export: emscripten_stack_get_base");
    assert(typeof wasmExports2["_emscripten_timeout"] != "undefined", "missing Wasm export: _emscripten_timeout");
    assert(typeof wasmExports2["setThrew"] != "undefined", "missing Wasm export: setThrew");
    assert(typeof wasmExports2["_emscripten_tempret_set"] != "undefined", "missing Wasm export: _emscripten_tempret_set");
    assert(typeof wasmExports2["emscripten_stack_init"] != "undefined", "missing Wasm export: emscripten_stack_init");
    assert(typeof wasmExports2["emscripten_stack_get_free"] != "undefined", "missing Wasm export: emscripten_stack_get_free");
    assert(typeof wasmExports2["_emscripten_stack_restore"] != "undefined", "missing Wasm export: _emscripten_stack_restore");
    assert(typeof wasmExports2["_emscripten_stack_alloc"] != "undefined", "missing Wasm export: _emscripten_stack_alloc");
    assert(typeof wasmExports2["emscripten_stack_get_current"] != "undefined", "missing Wasm export: emscripten_stack_get_current");
    assert(typeof wasmExports2["__cxa_decrement_exception_refcount"] != "undefined", "missing Wasm export: __cxa_decrement_exception_refcount");
    assert(typeof wasmExports2["__cxa_increment_exception_refcount"] != "undefined", "missing Wasm export: __cxa_increment_exception_refcount");
    assert(typeof wasmExports2["__get_exception_message"] != "undefined", "missing Wasm export: __get_exception_message");
    assert(typeof wasmExports2["__cxa_can_catch"] != "undefined", "missing Wasm export: __cxa_can_catch");
    assert(typeof wasmExports2["__cxa_get_exception_ptr"] != "undefined", "missing Wasm export: __cxa_get_exception_ptr");
    assert(typeof wasmExports2["__set_stack_limits"] != "undefined", "missing Wasm export: __set_stack_limits");
    assert(typeof wasmExports2["dynCall_iiiij"] != "undefined", "missing Wasm export: dynCall_iiiij");
    assert(typeof wasmExports2["dynCall_iij"] != "undefined", "missing Wasm export: dynCall_iij");
    assert(typeof wasmExports2["dynCall_iijii"] != "undefined", "missing Wasm export: dynCall_iijii");
    assert(typeof wasmExports2["dynCall_iiji"] != "undefined", "missing Wasm export: dynCall_iiji");
    assert(typeof wasmExports2["dynCall_jiji"] != "undefined", "missing Wasm export: dynCall_jiji");
    assert(typeof wasmExports2["dynCall_viijii"] != "undefined", "missing Wasm export: dynCall_viijii");
    assert(typeof wasmExports2["dynCall_jiiii"] != "undefined", "missing Wasm export: dynCall_jiiii");
    assert(typeof wasmExports2["dynCall_iiiiij"] != "undefined", "missing Wasm export: dynCall_iiiiij");
    assert(typeof wasmExports2["dynCall_iiiiijj"] != "undefined", "missing Wasm export: dynCall_iiiiijj");
    assert(typeof wasmExports2["dynCall_iiiiiijj"] != "undefined", "missing Wasm export: dynCall_iiiiiijj");
    assert(typeof wasmExports2["memory"] != "undefined", "missing Wasm export: memory");
    assert(typeof wasmExports2["__indirect_function_table"] != "undefined", "missing Wasm export: __indirect_function_table");
    ___getTypeName = createExportWrapper("__getTypeName", 1);
    _malloc = createExportWrapper("malloc", 1);
    _free = createExportWrapper("free", 1);
    _strerror = createExportWrapper("strerror", 1);
    _fflush = createExportWrapper("fflush", 1);
    _emscripten_stack_get_end = wasmExports2["emscripten_stack_get_end"];
    _emscripten_stack_get_base = wasmExports2["emscripten_stack_get_base"];
    __emscripten_timeout = createExportWrapper("_emscripten_timeout", 2);
    _setThrew = createExportWrapper("setThrew", 2);
    __emscripten_tempret_set = createExportWrapper("_emscripten_tempret_set", 1);
    _emscripten_stack_init = wasmExports2["emscripten_stack_init"];
    _emscripten_stack_get_free = wasmExports2["emscripten_stack_get_free"];
    __emscripten_stack_restore = wasmExports2["_emscripten_stack_restore"];
    __emscripten_stack_alloc = wasmExports2["_emscripten_stack_alloc"];
    _emscripten_stack_get_current = wasmExports2["emscripten_stack_get_current"];
    ___cxa_decrement_exception_refcount = createExportWrapper("__cxa_decrement_exception_refcount", 1);
    ___cxa_increment_exception_refcount = createExportWrapper("__cxa_increment_exception_refcount", 1);
    ___get_exception_message = createExportWrapper("__get_exception_message", 3);
    ___cxa_can_catch = createExportWrapper("__cxa_can_catch", 3);
    ___cxa_get_exception_ptr = createExportWrapper("__cxa_get_exception_ptr", 1);
    ___set_stack_limits = Module["___set_stack_limits"] = createExportWrapper("__set_stack_limits", 2);
    dynCall_iiiij = dynCalls["iiiij"] = createExportWrapper("dynCall_iiiij", 6);
    dynCall_iij = dynCalls["iij"] = createExportWrapper("dynCall_iij", 4);
    dynCall_iijii = dynCalls["iijii"] = createExportWrapper("dynCall_iijii", 6);
    dynCall_iiji = dynCalls["iiji"] = createExportWrapper("dynCall_iiji", 5);
    dynCall_jiji = dynCalls["jiji"] = createExportWrapper("dynCall_jiji", 5);
    dynCall_viijii = dynCalls["viijii"] = createExportWrapper("dynCall_viijii", 7);
    dynCall_jiiii = dynCalls["jiiii"] = createExportWrapper("dynCall_jiiii", 5);
    dynCall_iiiiij = dynCalls["iiiiij"] = createExportWrapper("dynCall_iiiiij", 7);
    dynCall_iiiiijj = dynCalls["iiiiijj"] = createExportWrapper("dynCall_iiiiijj", 9);
    dynCall_iiiiiijj = dynCalls["iiiiiijj"] = createExportWrapper("dynCall_iiiiiijj", 10);
    memory = wasmMemory = wasmExports2["memory"];
    __indirect_function_table = wasmTable = wasmExports2["__indirect_function_table"];
  }
  var wasmImports = { __assert_fail: ___assert_fail, __call_sighandler: ___call_sighandler, __cxa_begin_catch: ___cxa_begin_catch, __cxa_end_catch: ___cxa_end_catch, __cxa_find_matching_catch_2: ___cxa_find_matching_catch_2, __cxa_find_matching_catch_3: ___cxa_find_matching_catch_3, __cxa_rethrow: ___cxa_rethrow, __cxa_throw: ___cxa_throw, __cxa_uncaught_exceptions: ___cxa_uncaught_exceptions, __handle_stack_overflow: ___handle_stack_overflow, __resumeException: ___resumeException, __syscall_chmod: ___syscall_chmod, __syscall_faccessat: ___syscall_faccessat, __syscall_fchmod: ___syscall_fchmod, __syscall_fchown32: ___syscall_fchown32, __syscall_fcntl64: ___syscall_fcntl64, __syscall_fstat64: ___syscall_fstat64, __syscall_ftruncate64: ___syscall_ftruncate64, __syscall_getcwd: ___syscall_getcwd, __syscall_getdents64: ___syscall_getdents64, __syscall_ioctl: ___syscall_ioctl, __syscall_lstat64: ___syscall_lstat64, __syscall_mkdirat: ___syscall_mkdirat, __syscall_newfstatat: ___syscall_newfstatat, __syscall_openat: ___syscall_openat, __syscall_readlinkat: ___syscall_readlinkat, __syscall_rmdir: ___syscall_rmdir, __syscall_stat64: ___syscall_stat64, __syscall_unlinkat: ___syscall_unlinkat, __syscall_utimensat: ___syscall_utimensat, _abort_js: __abort_js, _embind_register_bigint: __embind_register_bigint, _embind_register_bool: __embind_register_bool, _embind_register_class: __embind_register_class, _embind_register_class_function: __embind_register_class_function, _embind_register_emval: __embind_register_emval, _embind_register_float: __embind_register_float, _embind_register_function: __embind_register_function, _embind_register_integer: __embind_register_integer, _embind_register_memory_view: __embind_register_memory_view, _embind_register_std_string: __embind_register_std_string, _embind_register_std_wstring: __embind_register_std_wstring, _embind_register_void: __embind_register_void, _emscripten_runtime_keepalive_clear: __emscripten_runtime_keepalive_clear, _emval_create_invoker: __emval_create_invoker, _emval_invoke: __emval_invoke, _emval_run_destructors: __emval_run_destructors, _localtime_js: __localtime_js, _setitimer_js: __setitimer_js, _tzset_js: __tzset_js, clock_time_get: _clock_time_get, emscripten_date_now: _emscripten_date_now, emscripten_get_now: _emscripten_get_now, emscripten_resize_heap: _emscripten_resize_heap, environ_get: _environ_get, environ_sizes_get: _environ_sizes_get, fd_close: _fd_close, fd_fdstat_get: _fd_fdstat_get, fd_read: _fd_read, fd_seek: _fd_seek, fd_sync: _fd_sync, fd_write: _fd_write, invoke_diii, invoke_fiii, invoke_i, invoke_ii, invoke_iii, invoke_iiii, invoke_iiiii, invoke_iiiiid, invoke_iiiiii, invoke_iiiiiii, invoke_iiiiiiii, invoke_iiiiiiiiiiii, invoke_jiiii, invoke_v, invoke_vi, invoke_vii, invoke_viii, invoke_viiii, invoke_viiiiii, invoke_viiiiiii, invoke_viiiiiiiiii, invoke_viiiiiiiiiiiiiii, proc_exit: _proc_exit, random_get: _random_get };
  function invoke_ii(index, a1) {
    var sp = stackSave();
    try {
      return getWasmTableEntry(index)(a1);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_iii(index, a1, a2) {
    var sp = stackSave();
    try {
      return getWasmTableEntry(index)(a1, a2);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_vi(index, a1) {
    var sp = stackSave();
    try {
      getWasmTableEntry(index)(a1);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_iiii(index, a1, a2, a3) {
    var sp = stackSave();
    try {
      return getWasmTableEntry(index)(a1, a2, a3);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_viii(index, a1, a2, a3) {
    var sp = stackSave();
    try {
      getWasmTableEntry(index)(a1, a2, a3);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_vii(index, a1, a2) {
    var sp = stackSave();
    try {
      getWasmTableEntry(index)(a1, a2);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_v(index) {
    var sp = stackSave();
    try {
      getWasmTableEntry(index)();
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiii(index, a1, a2, a3, a4, a5, a6) {
    var sp = stackSave();
    try {
      return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiii(index, a1, a2, a3, a4, a5) {
    var sp = stackSave();
    try {
      return getWasmTableEntry(index)(a1, a2, a3, a4, a5);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiid(index, a1, a2, a3, a4, a5) {
    var sp = stackSave();
    try {
      return getWasmTableEntry(index)(a1, a2, a3, a4, a5);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiiii(index, a1, a2, a3, a4, a5, a6, a7) {
    var sp = stackSave();
    try {
      return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiii(index, a1, a2, a3, a4) {
    var sp = stackSave();
    try {
      return getWasmTableEntry(index)(a1, a2, a3, a4);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_fiii(index, a1, a2, a3) {
    var sp = stackSave();
    try {
      return getWasmTableEntry(index)(a1, a2, a3);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_diii(index, a1, a2, a3) {
    var sp = stackSave();
    try {
      return getWasmTableEntry(index)(a1, a2, a3);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_viiii(index, a1, a2, a3, a4) {
    var sp = stackSave();
    try {
      getWasmTableEntry(index)(a1, a2, a3, a4);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_i(index) {
    var sp = stackSave();
    try {
      return getWasmTableEntry(index)();
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiii(index, a1, a2, a3, a4, a5, a6, a7) {
    var sp = stackSave();
    try {
      getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_iiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11) {
    var sp = stackSave();
    try {
      return getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10) {
    var sp = stackSave();
    try {
      getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiiiiiiiiiiii(index, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15) {
    var sp = stackSave();
    try {
      getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_viiiiii(index, a1, a2, a3, a4, a5, a6) {
    var sp = stackSave();
    try {
      getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  function invoke_jiiii(index, a1, a2, a3, a4) {
    var sp = stackSave();
    try {
      return dynCall_jiiii(index, a1, a2, a3, a4);
    } catch (e) {
      stackRestore(sp);
      if (!(e instanceof EmscriptenEH)) throw e;
      _setThrew(1, 0);
    }
  }
  var calledRun;
  function stackCheckInit() {
    _emscripten_stack_init();
    writeStackCookie();
  }
  function run() {
    if (runDependencies > 0) {
      dependenciesFulfilled = run;
      return;
    }
    stackCheckInit();
    preRun();
    if (runDependencies > 0) {
      dependenciesFulfilled = run;
      return;
    }
    function doRun() {
      var _readyPromiseResolve, _Module$onRuntimeInit;
      assert(!calledRun);
      calledRun = true;
      Module["calledRun"] = true;
      if (ABORT) return;
      initRuntime();
      (_readyPromiseResolve = readyPromiseResolve) === null || _readyPromiseResolve === void 0 || _readyPromiseResolve(Module);
      (_Module$onRuntimeInit = Module["onRuntimeInitialized"]) === null || _Module$onRuntimeInit === void 0 || _Module$onRuntimeInit.call(Module);
      consumedModuleProp("onRuntimeInitialized");
      assert(!Module["_main"], 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]');
      postRun();
    }
    if (Module["setStatus"]) {
      Module["setStatus"]("Running...");
      setTimeout(function() {
        setTimeout(function() {
          return Module["setStatus"]("");
        }, 1);
        doRun();
      }, 1);
    } else {
      doRun();
    }
    checkStackCookie();
  }
  function checkUnflushedContent() {
    var oldOut = out;
    var oldErr = err;
    var has = false;
    out = err = function err2(x) {
      has = true;
    };
    try {
      _fflush(0);
      for (var _i6 = 0, _arr2 = ["stdout", "stderr"]; _i6 < _arr2.length; _i6++) {
        var _tty;
        var name = _arr2[_i6];
        var info = FS.analyzePath("/dev/" + name);
        if (!info) return;
        var stream = info.object;
        var rdev = stream.rdev;
        var tty = TTY.ttys[rdev];
        if ((_tty = tty) !== null && _tty !== void 0 && (_tty = _tty.output) !== null && _tty !== void 0 && _tty.length) {
          has = true;
        }
      }
    } catch (e) {
    }
    out = oldOut;
    err = oldErr;
    if (has) {
      _warnOnce("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.");
    }
  }
  var wasmExports;
  wasmExports = await createWasm();
  run();
  if (runtimeInitialized) {
    moduleRtn = Module;
  } else {
    moduleRtn = new Promise(function(resolve, reject) {
      readyPromiseResolve = resolve;
      readyPromiseReject = reject;
    });
  }
  var _loop3 = function _loop32() {
    var prop = _Object$keys[_i7];
    if (!(prop in moduleArg)) {
      Object.defineProperty(moduleArg, prop, { configurable: true, get: function get() {
        abort("Access to module property ('".concat(prop, "') is no longer possible via the module constructor argument; Instead, use the result of the module constructor."));
      } });
    }
  };
  for (var _i7 = 0, _Object$keys = Object.keys(Module); _i7 < _Object$keys.length; _i7++) {
    _loop3();
  }
  ;
  return moduleRtn;
}
var surge_wasm_default = SurgeModule;
export {
  surge_wasm_default as default
};
