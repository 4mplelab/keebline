/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
import $protobuf from "protobufjs/minimal.js";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const cormoran = $root.cormoran = (() => {

    /**
     * Namespace cormoran.
     * @exports cormoran
     * @namespace
     */
    const cormoran = {};

    cormoran.fast_keymap = (function() {

        /**
         * Namespace fast_keymap.
         * @memberof cormoran
         * @namespace
         */
        const fast_keymap = {};

        fast_keymap.Request = (function() {

            /**
             * Properties of a Request.
             * @memberof cormoran.fast_keymap
             * @interface IRequest
             * @property {boolean|null} [getSnapshot] Request getSnapshot
             * @property {cormoran.fast_keymap.IListBehaviorsRequest|null} [listBehaviors] Request listBehaviors
             * @property {cormoran.fast_keymap.IGetBehaviorsRequest|null} [getBehaviors] Request getBehaviors
             * @property {cormoran.fast_keymap.IGetLayerRequest|null} [getLayer] Request getLayer
             * @property {cormoran.fast_keymap.IGetLayerRequest|null} [getDefaultLayer] Request getDefaultLayer
             * @property {cormoran.fast_keymap.IGetLayerRequest|null} [getEditedLayer] Request getEditedLayer
             * @property {cormoran.fast_keymap.IGetPhysicalLayoutsRequest|null} [getPhysicalLayouts] Request getPhysicalLayouts
             * @property {cormoran.fast_keymap.IGetPhysicalLayoutRequest|null} [getPhysicalLayout] Request getPhysicalLayout
             * @property {cormoran.fast_keymap.IGetLayersRequest|null} [getLayers] Request getLayers
             * @property {boolean|null} [getPending] Request getPending
             */

            /**
             * Constructs a new Request.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a Request.
             * @implements IRequest
             * @constructor
             * @param {cormoran.fast_keymap.IRequest=} [properties] Properties to set
             */
            function Request(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Request getSnapshot.
             * @member {boolean|null|undefined} getSnapshot
             * @memberof cormoran.fast_keymap.Request
             * @instance
             */
            Request.prototype.getSnapshot = null;

            /**
             * Request listBehaviors.
             * @member {cormoran.fast_keymap.IListBehaviorsRequest|null|undefined} listBehaviors
             * @memberof cormoran.fast_keymap.Request
             * @instance
             */
            Request.prototype.listBehaviors = null;

            /**
             * Request getBehaviors.
             * @member {cormoran.fast_keymap.IGetBehaviorsRequest|null|undefined} getBehaviors
             * @memberof cormoran.fast_keymap.Request
             * @instance
             */
            Request.prototype.getBehaviors = null;

            /**
             * Request getLayer.
             * @member {cormoran.fast_keymap.IGetLayerRequest|null|undefined} getLayer
             * @memberof cormoran.fast_keymap.Request
             * @instance
             */
            Request.prototype.getLayer = null;

            /**
             * Request getDefaultLayer.
             * @member {cormoran.fast_keymap.IGetLayerRequest|null|undefined} getDefaultLayer
             * @memberof cormoran.fast_keymap.Request
             * @instance
             */
            Request.prototype.getDefaultLayer = null;

            /**
             * Request getEditedLayer.
             * @member {cormoran.fast_keymap.IGetLayerRequest|null|undefined} getEditedLayer
             * @memberof cormoran.fast_keymap.Request
             * @instance
             */
            Request.prototype.getEditedLayer = null;

            /**
             * Request getPhysicalLayouts.
             * @member {cormoran.fast_keymap.IGetPhysicalLayoutsRequest|null|undefined} getPhysicalLayouts
             * @memberof cormoran.fast_keymap.Request
             * @instance
             */
            Request.prototype.getPhysicalLayouts = null;

            /**
             * Request getPhysicalLayout.
             * @member {cormoran.fast_keymap.IGetPhysicalLayoutRequest|null|undefined} getPhysicalLayout
             * @memberof cormoran.fast_keymap.Request
             * @instance
             */
            Request.prototype.getPhysicalLayout = null;

            /**
             * Request getLayers.
             * @member {cormoran.fast_keymap.IGetLayersRequest|null|undefined} getLayers
             * @memberof cormoran.fast_keymap.Request
             * @instance
             */
            Request.prototype.getLayers = null;

            /**
             * Request getPending.
             * @member {boolean|null|undefined} getPending
             * @memberof cormoran.fast_keymap.Request
             * @instance
             */
            Request.prototype.getPending = null;

            // OneOf field names bound to virtual getters and setters
            let $oneOfFields;

            /**
             * Request requestType.
             * @member {"getSnapshot"|"listBehaviors"|"getBehaviors"|"getLayer"|"getDefaultLayer"|"getEditedLayer"|"getPhysicalLayouts"|"getPhysicalLayout"|"getLayers"|"getPending"|undefined} requestType
             * @memberof cormoran.fast_keymap.Request
             * @instance
             */
            Object.defineProperty(Request.prototype, "requestType", {
                get: $util.oneOfGetter($oneOfFields = ["getSnapshot", "listBehaviors", "getBehaviors", "getLayer", "getDefaultLayer", "getEditedLayer", "getPhysicalLayouts", "getPhysicalLayout", "getLayers", "getPending"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new Request instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.Request
             * @static
             * @param {cormoran.fast_keymap.IRequest=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.Request} Request instance
             */
            Request.create = function create(properties) {
                return new Request(properties);
            };

            /**
             * Encodes the specified Request message. Does not implicitly {@link cormoran.fast_keymap.Request.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.Request
             * @static
             * @param {cormoran.fast_keymap.IRequest} message Request message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Request.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.getSnapshot != null && Object.hasOwnProperty.call(message, "getSnapshot"))
                    writer.uint32(/* id 1, wireType 0 =*/8).bool(message.getSnapshot);
                if (message.listBehaviors != null && Object.hasOwnProperty.call(message, "listBehaviors"))
                    $root.cormoran.fast_keymap.ListBehaviorsRequest.encode(message.listBehaviors, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
                if (message.getBehaviors != null && Object.hasOwnProperty.call(message, "getBehaviors"))
                    $root.cormoran.fast_keymap.GetBehaviorsRequest.encode(message.getBehaviors, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
                if (message.getLayer != null && Object.hasOwnProperty.call(message, "getLayer"))
                    $root.cormoran.fast_keymap.GetLayerRequest.encode(message.getLayer, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
                if (message.getDefaultLayer != null && Object.hasOwnProperty.call(message, "getDefaultLayer"))
                    $root.cormoran.fast_keymap.GetLayerRequest.encode(message.getDefaultLayer, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
                if (message.getEditedLayer != null && Object.hasOwnProperty.call(message, "getEditedLayer"))
                    $root.cormoran.fast_keymap.GetLayerRequest.encode(message.getEditedLayer, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
                if (message.getPhysicalLayouts != null && Object.hasOwnProperty.call(message, "getPhysicalLayouts"))
                    $root.cormoran.fast_keymap.GetPhysicalLayoutsRequest.encode(message.getPhysicalLayouts, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
                if (message.getPhysicalLayout != null && Object.hasOwnProperty.call(message, "getPhysicalLayout"))
                    $root.cormoran.fast_keymap.GetPhysicalLayoutRequest.encode(message.getPhysicalLayout, writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
                if (message.getLayers != null && Object.hasOwnProperty.call(message, "getLayers"))
                    $root.cormoran.fast_keymap.GetLayersRequest.encode(message.getLayers, writer.uint32(/* id 9, wireType 2 =*/74).fork(), q + 1).ldelim();
                if (message.getPending != null && Object.hasOwnProperty.call(message, "getPending"))
                    writer.uint32(/* id 10, wireType 0 =*/80).bool(message.getPending);
                return writer;
            };

            /**
             * Encodes the specified Request message, length delimited. Does not implicitly {@link cormoran.fast_keymap.Request.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.Request
             * @static
             * @param {cormoran.fast_keymap.IRequest} message Request message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Request.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Request message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.Request
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.Request} Request
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Request.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.Request();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.getSnapshot = reader.bool();
                            break;
                        }
                    case 2: {
                            message.listBehaviors = $root.cormoran.fast_keymap.ListBehaviorsRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 3: {
                            message.getBehaviors = $root.cormoran.fast_keymap.GetBehaviorsRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 4: {
                            message.getLayer = $root.cormoran.fast_keymap.GetLayerRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 5: {
                            message.getDefaultLayer = $root.cormoran.fast_keymap.GetLayerRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 6: {
                            message.getEditedLayer = $root.cormoran.fast_keymap.GetLayerRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 7: {
                            message.getPhysicalLayouts = $root.cormoran.fast_keymap.GetPhysicalLayoutsRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 8: {
                            message.getPhysicalLayout = $root.cormoran.fast_keymap.GetPhysicalLayoutRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 9: {
                            message.getLayers = $root.cormoran.fast_keymap.GetLayersRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 10: {
                            message.getPending = reader.bool();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a Request message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.Request
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.Request} Request
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Request.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Request message.
             * @function verify
             * @memberof cormoran.fast_keymap.Request
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Request.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                let properties = {};
                if (message.getSnapshot != null && Object.hasOwnProperty.call(message, "getSnapshot")) {
                    properties.requestType = 1;
                    if (typeof message.getSnapshot !== "boolean")
                        return "getSnapshot: boolean expected";
                }
                if (message.listBehaviors != null && Object.hasOwnProperty.call(message, "listBehaviors")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.ListBehaviorsRequest.verify(message.listBehaviors, long + 1);
                        if (error)
                            return "listBehaviors." + error;
                    }
                }
                if (message.getBehaviors != null && Object.hasOwnProperty.call(message, "getBehaviors")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.GetBehaviorsRequest.verify(message.getBehaviors, long + 1);
                        if (error)
                            return "getBehaviors." + error;
                    }
                }
                if (message.getLayer != null && Object.hasOwnProperty.call(message, "getLayer")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.GetLayerRequest.verify(message.getLayer, long + 1);
                        if (error)
                            return "getLayer." + error;
                    }
                }
                if (message.getDefaultLayer != null && Object.hasOwnProperty.call(message, "getDefaultLayer")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.GetLayerRequest.verify(message.getDefaultLayer, long + 1);
                        if (error)
                            return "getDefaultLayer." + error;
                    }
                }
                if (message.getEditedLayer != null && Object.hasOwnProperty.call(message, "getEditedLayer")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.GetLayerRequest.verify(message.getEditedLayer, long + 1);
                        if (error)
                            return "getEditedLayer." + error;
                    }
                }
                if (message.getPhysicalLayouts != null && Object.hasOwnProperty.call(message, "getPhysicalLayouts")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.GetPhysicalLayoutsRequest.verify(message.getPhysicalLayouts, long + 1);
                        if (error)
                            return "getPhysicalLayouts." + error;
                    }
                }
                if (message.getPhysicalLayout != null && Object.hasOwnProperty.call(message, "getPhysicalLayout")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.GetPhysicalLayoutRequest.verify(message.getPhysicalLayout, long + 1);
                        if (error)
                            return "getPhysicalLayout." + error;
                    }
                }
                if (message.getLayers != null && Object.hasOwnProperty.call(message, "getLayers")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.GetLayersRequest.verify(message.getLayers, long + 1);
                        if (error)
                            return "getLayers." + error;
                    }
                }
                if (message.getPending != null && Object.hasOwnProperty.call(message, "getPending")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    if (typeof message.getPending !== "boolean")
                        return "getPending: boolean expected";
                }
                return null;
            };

            /**
             * Creates a Request message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.Request
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.Request} Request
             */
            Request.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.Request)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.Request: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.Request();
                if (object.getSnapshot != null)
                    message.getSnapshot = Boolean(object.getSnapshot);
                if (object.listBehaviors != null) {
                    if (!$util.isObject(object.listBehaviors))
                        throw TypeError(".cormoran.fast_keymap.Request.listBehaviors: object expected");
                    message.listBehaviors = $root.cormoran.fast_keymap.ListBehaviorsRequest.fromObject(object.listBehaviors, long + 1);
                }
                if (object.getBehaviors != null) {
                    if (!$util.isObject(object.getBehaviors))
                        throw TypeError(".cormoran.fast_keymap.Request.getBehaviors: object expected");
                    message.getBehaviors = $root.cormoran.fast_keymap.GetBehaviorsRequest.fromObject(object.getBehaviors, long + 1);
                }
                if (object.getLayer != null) {
                    if (!$util.isObject(object.getLayer))
                        throw TypeError(".cormoran.fast_keymap.Request.getLayer: object expected");
                    message.getLayer = $root.cormoran.fast_keymap.GetLayerRequest.fromObject(object.getLayer, long + 1);
                }
                if (object.getDefaultLayer != null) {
                    if (!$util.isObject(object.getDefaultLayer))
                        throw TypeError(".cormoran.fast_keymap.Request.getDefaultLayer: object expected");
                    message.getDefaultLayer = $root.cormoran.fast_keymap.GetLayerRequest.fromObject(object.getDefaultLayer, long + 1);
                }
                if (object.getEditedLayer != null) {
                    if (!$util.isObject(object.getEditedLayer))
                        throw TypeError(".cormoran.fast_keymap.Request.getEditedLayer: object expected");
                    message.getEditedLayer = $root.cormoran.fast_keymap.GetLayerRequest.fromObject(object.getEditedLayer, long + 1);
                }
                if (object.getPhysicalLayouts != null) {
                    if (!$util.isObject(object.getPhysicalLayouts))
                        throw TypeError(".cormoran.fast_keymap.Request.getPhysicalLayouts: object expected");
                    message.getPhysicalLayouts = $root.cormoran.fast_keymap.GetPhysicalLayoutsRequest.fromObject(object.getPhysicalLayouts, long + 1);
                }
                if (object.getPhysicalLayout != null) {
                    if (!$util.isObject(object.getPhysicalLayout))
                        throw TypeError(".cormoran.fast_keymap.Request.getPhysicalLayout: object expected");
                    message.getPhysicalLayout = $root.cormoran.fast_keymap.GetPhysicalLayoutRequest.fromObject(object.getPhysicalLayout, long + 1);
                }
                if (object.getLayers != null) {
                    if (!$util.isObject(object.getLayers))
                        throw TypeError(".cormoran.fast_keymap.Request.getLayers: object expected");
                    message.getLayers = $root.cormoran.fast_keymap.GetLayersRequest.fromObject(object.getLayers, long + 1);
                }
                if (object.getPending != null)
                    message.getPending = Boolean(object.getPending);
                return message;
            };

            /**
             * Creates a plain object from a Request message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.Request
             * @static
             * @param {cormoran.fast_keymap.Request} message Request
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Request.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (message.getSnapshot != null && Object.hasOwnProperty.call(message, "getSnapshot")) {
                    object.getSnapshot = message.getSnapshot;
                    if (options.oneofs)
                        object.requestType = "getSnapshot";
                }
                if (message.listBehaviors != null && Object.hasOwnProperty.call(message, "listBehaviors")) {
                    object.listBehaviors = $root.cormoran.fast_keymap.ListBehaviorsRequest.toObject(message.listBehaviors, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "listBehaviors";
                }
                if (message.getBehaviors != null && Object.hasOwnProperty.call(message, "getBehaviors")) {
                    object.getBehaviors = $root.cormoran.fast_keymap.GetBehaviorsRequest.toObject(message.getBehaviors, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "getBehaviors";
                }
                if (message.getLayer != null && Object.hasOwnProperty.call(message, "getLayer")) {
                    object.getLayer = $root.cormoran.fast_keymap.GetLayerRequest.toObject(message.getLayer, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "getLayer";
                }
                if (message.getDefaultLayer != null && Object.hasOwnProperty.call(message, "getDefaultLayer")) {
                    object.getDefaultLayer = $root.cormoran.fast_keymap.GetLayerRequest.toObject(message.getDefaultLayer, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "getDefaultLayer";
                }
                if (message.getEditedLayer != null && Object.hasOwnProperty.call(message, "getEditedLayer")) {
                    object.getEditedLayer = $root.cormoran.fast_keymap.GetLayerRequest.toObject(message.getEditedLayer, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "getEditedLayer";
                }
                if (message.getPhysicalLayouts != null && Object.hasOwnProperty.call(message, "getPhysicalLayouts")) {
                    object.getPhysicalLayouts = $root.cormoran.fast_keymap.GetPhysicalLayoutsRequest.toObject(message.getPhysicalLayouts, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "getPhysicalLayouts";
                }
                if (message.getPhysicalLayout != null && Object.hasOwnProperty.call(message, "getPhysicalLayout")) {
                    object.getPhysicalLayout = $root.cormoran.fast_keymap.GetPhysicalLayoutRequest.toObject(message.getPhysicalLayout, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "getPhysicalLayout";
                }
                if (message.getLayers != null && Object.hasOwnProperty.call(message, "getLayers")) {
                    object.getLayers = $root.cormoran.fast_keymap.GetLayersRequest.toObject(message.getLayers, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "getLayers";
                }
                if (message.getPending != null && Object.hasOwnProperty.call(message, "getPending")) {
                    object.getPending = message.getPending;
                    if (options.oneofs)
                        object.requestType = "getPending";
                }
                return object;
            };

            /**
             * Converts this Request to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.Request
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Request.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for Request
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.Request
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            Request.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.Request";
            };

            return Request;
        })();

        fast_keymap.Response = (function() {

            /**
             * Properties of a Response.
             * @memberof cormoran.fast_keymap
             * @interface IResponse
             * @property {cormoran.fast_keymap.IErrorResponse|null} [error] Response error
             * @property {cormoran.fast_keymap.ISnapshot|null} [snapshot] Response snapshot
             * @property {cormoran.fast_keymap.IListBehaviorsResponse|null} [listBehaviors] Response listBehaviors
             * @property {cormoran.fast_keymap.IGetBehaviorsResponse|null} [getBehaviors] Response getBehaviors
             * @property {cormoran.fast_keymap.ILayer|null} [getLayer] Response getLayer
             * @property {cormoran.fast_keymap.ILayer|null} [getDefaultLayer] Response getDefaultLayer
             * @property {cormoran.fast_keymap.IEditedLayer|null} [getEditedLayer] Response getEditedLayer
             * @property {cormoran.fast_keymap.IPhysicalLayoutsResponse|null} [getPhysicalLayouts] Response getPhysicalLayouts
             * @property {cormoran.fast_keymap.IPhysicalLayoutResponse|null} [getPhysicalLayout] Response getPhysicalLayout
             * @property {cormoran.fast_keymap.IGetLayersResponse|null} [getLayers] Response getLayers
             * @property {cormoran.fast_keymap.IPendingResponse|null} [getPending] Response getPending
             */

            /**
             * Constructs a new Response.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a Response.
             * @implements IResponse
             * @constructor
             * @param {cormoran.fast_keymap.IResponse=} [properties] Properties to set
             */
            function Response(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Response error.
             * @member {cormoran.fast_keymap.IErrorResponse|null|undefined} error
             * @memberof cormoran.fast_keymap.Response
             * @instance
             */
            Response.prototype.error = null;

            /**
             * Response snapshot.
             * @member {cormoran.fast_keymap.ISnapshot|null|undefined} snapshot
             * @memberof cormoran.fast_keymap.Response
             * @instance
             */
            Response.prototype.snapshot = null;

            /**
             * Response listBehaviors.
             * @member {cormoran.fast_keymap.IListBehaviorsResponse|null|undefined} listBehaviors
             * @memberof cormoran.fast_keymap.Response
             * @instance
             */
            Response.prototype.listBehaviors = null;

            /**
             * Response getBehaviors.
             * @member {cormoran.fast_keymap.IGetBehaviorsResponse|null|undefined} getBehaviors
             * @memberof cormoran.fast_keymap.Response
             * @instance
             */
            Response.prototype.getBehaviors = null;

            /**
             * Response getLayer.
             * @member {cormoran.fast_keymap.ILayer|null|undefined} getLayer
             * @memberof cormoran.fast_keymap.Response
             * @instance
             */
            Response.prototype.getLayer = null;

            /**
             * Response getDefaultLayer.
             * @member {cormoran.fast_keymap.ILayer|null|undefined} getDefaultLayer
             * @memberof cormoran.fast_keymap.Response
             * @instance
             */
            Response.prototype.getDefaultLayer = null;

            /**
             * Response getEditedLayer.
             * @member {cormoran.fast_keymap.IEditedLayer|null|undefined} getEditedLayer
             * @memberof cormoran.fast_keymap.Response
             * @instance
             */
            Response.prototype.getEditedLayer = null;

            /**
             * Response getPhysicalLayouts.
             * @member {cormoran.fast_keymap.IPhysicalLayoutsResponse|null|undefined} getPhysicalLayouts
             * @memberof cormoran.fast_keymap.Response
             * @instance
             */
            Response.prototype.getPhysicalLayouts = null;

            /**
             * Response getPhysicalLayout.
             * @member {cormoran.fast_keymap.IPhysicalLayoutResponse|null|undefined} getPhysicalLayout
             * @memberof cormoran.fast_keymap.Response
             * @instance
             */
            Response.prototype.getPhysicalLayout = null;

            /**
             * Response getLayers.
             * @member {cormoran.fast_keymap.IGetLayersResponse|null|undefined} getLayers
             * @memberof cormoran.fast_keymap.Response
             * @instance
             */
            Response.prototype.getLayers = null;

            /**
             * Response getPending.
             * @member {cormoran.fast_keymap.IPendingResponse|null|undefined} getPending
             * @memberof cormoran.fast_keymap.Response
             * @instance
             */
            Response.prototype.getPending = null;

            // OneOf field names bound to virtual getters and setters
            let $oneOfFields;

            /**
             * Response responseType.
             * @member {"error"|"snapshot"|"listBehaviors"|"getBehaviors"|"getLayer"|"getDefaultLayer"|"getEditedLayer"|"getPhysicalLayouts"|"getPhysicalLayout"|"getLayers"|"getPending"|undefined} responseType
             * @memberof cormoran.fast_keymap.Response
             * @instance
             */
            Object.defineProperty(Response.prototype, "responseType", {
                get: $util.oneOfGetter($oneOfFields = ["error", "snapshot", "listBehaviors", "getBehaviors", "getLayer", "getDefaultLayer", "getEditedLayer", "getPhysicalLayouts", "getPhysicalLayout", "getLayers", "getPending"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new Response instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.Response
             * @static
             * @param {cormoran.fast_keymap.IResponse=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.Response} Response instance
             */
            Response.create = function create(properties) {
                return new Response(properties);
            };

            /**
             * Encodes the specified Response message. Does not implicitly {@link cormoran.fast_keymap.Response.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.Response
             * @static
             * @param {cormoran.fast_keymap.IResponse} message Response message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Response.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.error != null && Object.hasOwnProperty.call(message, "error"))
                    $root.cormoran.fast_keymap.ErrorResponse.encode(message.error, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
                if (message.snapshot != null && Object.hasOwnProperty.call(message, "snapshot"))
                    $root.cormoran.fast_keymap.Snapshot.encode(message.snapshot, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
                if (message.listBehaviors != null && Object.hasOwnProperty.call(message, "listBehaviors"))
                    $root.cormoran.fast_keymap.ListBehaviorsResponse.encode(message.listBehaviors, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
                if (message.getBehaviors != null && Object.hasOwnProperty.call(message, "getBehaviors"))
                    $root.cormoran.fast_keymap.GetBehaviorsResponse.encode(message.getBehaviors, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
                if (message.getLayer != null && Object.hasOwnProperty.call(message, "getLayer"))
                    $root.cormoran.fast_keymap.Layer.encode(message.getLayer, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
                if (message.getDefaultLayer != null && Object.hasOwnProperty.call(message, "getDefaultLayer"))
                    $root.cormoran.fast_keymap.Layer.encode(message.getDefaultLayer, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
                if (message.getEditedLayer != null && Object.hasOwnProperty.call(message, "getEditedLayer"))
                    $root.cormoran.fast_keymap.EditedLayer.encode(message.getEditedLayer, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
                if (message.getPhysicalLayouts != null && Object.hasOwnProperty.call(message, "getPhysicalLayouts"))
                    $root.cormoran.fast_keymap.PhysicalLayoutsResponse.encode(message.getPhysicalLayouts, writer.uint32(/* id 8, wireType 2 =*/66).fork(), q + 1).ldelim();
                if (message.getPhysicalLayout != null && Object.hasOwnProperty.call(message, "getPhysicalLayout"))
                    $root.cormoran.fast_keymap.PhysicalLayoutResponse.encode(message.getPhysicalLayout, writer.uint32(/* id 9, wireType 2 =*/74).fork(), q + 1).ldelim();
                if (message.getLayers != null && Object.hasOwnProperty.call(message, "getLayers"))
                    $root.cormoran.fast_keymap.GetLayersResponse.encode(message.getLayers, writer.uint32(/* id 10, wireType 2 =*/82).fork(), q + 1).ldelim();
                if (message.getPending != null && Object.hasOwnProperty.call(message, "getPending"))
                    $root.cormoran.fast_keymap.PendingResponse.encode(message.getPending, writer.uint32(/* id 11, wireType 2 =*/90).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified Response message, length delimited. Does not implicitly {@link cormoran.fast_keymap.Response.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.Response
             * @static
             * @param {cormoran.fast_keymap.IResponse} message Response message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Response.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Response message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.Response
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.Response} Response
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Response.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.Response();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.error = $root.cormoran.fast_keymap.ErrorResponse.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 2: {
                            message.snapshot = $root.cormoran.fast_keymap.Snapshot.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 3: {
                            message.listBehaviors = $root.cormoran.fast_keymap.ListBehaviorsResponse.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 4: {
                            message.getBehaviors = $root.cormoran.fast_keymap.GetBehaviorsResponse.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 5: {
                            message.getLayer = $root.cormoran.fast_keymap.Layer.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 6: {
                            message.getDefaultLayer = $root.cormoran.fast_keymap.Layer.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 7: {
                            message.getEditedLayer = $root.cormoran.fast_keymap.EditedLayer.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 8: {
                            message.getPhysicalLayouts = $root.cormoran.fast_keymap.PhysicalLayoutsResponse.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 9: {
                            message.getPhysicalLayout = $root.cormoran.fast_keymap.PhysicalLayoutResponse.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 10: {
                            message.getLayers = $root.cormoran.fast_keymap.GetLayersResponse.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 11: {
                            message.getPending = $root.cormoran.fast_keymap.PendingResponse.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a Response message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.Response
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.Response} Response
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Response.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Response message.
             * @function verify
             * @memberof cormoran.fast_keymap.Response
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Response.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                let properties = {};
                if (message.error != null && Object.hasOwnProperty.call(message, "error")) {
                    properties.responseType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.ErrorResponse.verify(message.error, long + 1);
                        if (error)
                            return "error." + error;
                    }
                }
                if (message.snapshot != null && Object.hasOwnProperty.call(message, "snapshot")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.Snapshot.verify(message.snapshot, long + 1);
                        if (error)
                            return "snapshot." + error;
                    }
                }
                if (message.listBehaviors != null && Object.hasOwnProperty.call(message, "listBehaviors")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.ListBehaviorsResponse.verify(message.listBehaviors, long + 1);
                        if (error)
                            return "listBehaviors." + error;
                    }
                }
                if (message.getBehaviors != null && Object.hasOwnProperty.call(message, "getBehaviors")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.GetBehaviorsResponse.verify(message.getBehaviors, long + 1);
                        if (error)
                            return "getBehaviors." + error;
                    }
                }
                if (message.getLayer != null && Object.hasOwnProperty.call(message, "getLayer")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.Layer.verify(message.getLayer, long + 1);
                        if (error)
                            return "getLayer." + error;
                    }
                }
                if (message.getDefaultLayer != null && Object.hasOwnProperty.call(message, "getDefaultLayer")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.Layer.verify(message.getDefaultLayer, long + 1);
                        if (error)
                            return "getDefaultLayer." + error;
                    }
                }
                if (message.getEditedLayer != null && Object.hasOwnProperty.call(message, "getEditedLayer")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.EditedLayer.verify(message.getEditedLayer, long + 1);
                        if (error)
                            return "getEditedLayer." + error;
                    }
                }
                if (message.getPhysicalLayouts != null && Object.hasOwnProperty.call(message, "getPhysicalLayouts")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.PhysicalLayoutsResponse.verify(message.getPhysicalLayouts, long + 1);
                        if (error)
                            return "getPhysicalLayouts." + error;
                    }
                }
                if (message.getPhysicalLayout != null && Object.hasOwnProperty.call(message, "getPhysicalLayout")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.PhysicalLayoutResponse.verify(message.getPhysicalLayout, long + 1);
                        if (error)
                            return "getPhysicalLayout." + error;
                    }
                }
                if (message.getLayers != null && Object.hasOwnProperty.call(message, "getLayers")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.GetLayersResponse.verify(message.getLayers, long + 1);
                        if (error)
                            return "getLayers." + error;
                    }
                }
                if (message.getPending != null && Object.hasOwnProperty.call(message, "getPending")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.PendingResponse.verify(message.getPending, long + 1);
                        if (error)
                            return "getPending." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a Response message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.Response
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.Response} Response
             */
            Response.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.Response)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.Response: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.Response();
                if (object.error != null) {
                    if (!$util.isObject(object.error))
                        throw TypeError(".cormoran.fast_keymap.Response.error: object expected");
                    message.error = $root.cormoran.fast_keymap.ErrorResponse.fromObject(object.error, long + 1);
                }
                if (object.snapshot != null) {
                    if (!$util.isObject(object.snapshot))
                        throw TypeError(".cormoran.fast_keymap.Response.snapshot: object expected");
                    message.snapshot = $root.cormoran.fast_keymap.Snapshot.fromObject(object.snapshot, long + 1);
                }
                if (object.listBehaviors != null) {
                    if (!$util.isObject(object.listBehaviors))
                        throw TypeError(".cormoran.fast_keymap.Response.listBehaviors: object expected");
                    message.listBehaviors = $root.cormoran.fast_keymap.ListBehaviorsResponse.fromObject(object.listBehaviors, long + 1);
                }
                if (object.getBehaviors != null) {
                    if (!$util.isObject(object.getBehaviors))
                        throw TypeError(".cormoran.fast_keymap.Response.getBehaviors: object expected");
                    message.getBehaviors = $root.cormoran.fast_keymap.GetBehaviorsResponse.fromObject(object.getBehaviors, long + 1);
                }
                if (object.getLayer != null) {
                    if (!$util.isObject(object.getLayer))
                        throw TypeError(".cormoran.fast_keymap.Response.getLayer: object expected");
                    message.getLayer = $root.cormoran.fast_keymap.Layer.fromObject(object.getLayer, long + 1);
                }
                if (object.getDefaultLayer != null) {
                    if (!$util.isObject(object.getDefaultLayer))
                        throw TypeError(".cormoran.fast_keymap.Response.getDefaultLayer: object expected");
                    message.getDefaultLayer = $root.cormoran.fast_keymap.Layer.fromObject(object.getDefaultLayer, long + 1);
                }
                if (object.getEditedLayer != null) {
                    if (!$util.isObject(object.getEditedLayer))
                        throw TypeError(".cormoran.fast_keymap.Response.getEditedLayer: object expected");
                    message.getEditedLayer = $root.cormoran.fast_keymap.EditedLayer.fromObject(object.getEditedLayer, long + 1);
                }
                if (object.getPhysicalLayouts != null) {
                    if (!$util.isObject(object.getPhysicalLayouts))
                        throw TypeError(".cormoran.fast_keymap.Response.getPhysicalLayouts: object expected");
                    message.getPhysicalLayouts = $root.cormoran.fast_keymap.PhysicalLayoutsResponse.fromObject(object.getPhysicalLayouts, long + 1);
                }
                if (object.getPhysicalLayout != null) {
                    if (!$util.isObject(object.getPhysicalLayout))
                        throw TypeError(".cormoran.fast_keymap.Response.getPhysicalLayout: object expected");
                    message.getPhysicalLayout = $root.cormoran.fast_keymap.PhysicalLayoutResponse.fromObject(object.getPhysicalLayout, long + 1);
                }
                if (object.getLayers != null) {
                    if (!$util.isObject(object.getLayers))
                        throw TypeError(".cormoran.fast_keymap.Response.getLayers: object expected");
                    message.getLayers = $root.cormoran.fast_keymap.GetLayersResponse.fromObject(object.getLayers, long + 1);
                }
                if (object.getPending != null) {
                    if (!$util.isObject(object.getPending))
                        throw TypeError(".cormoran.fast_keymap.Response.getPending: object expected");
                    message.getPending = $root.cormoran.fast_keymap.PendingResponse.fromObject(object.getPending, long + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from a Response message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.Response
             * @static
             * @param {cormoran.fast_keymap.Response} message Response
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Response.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (message.error != null && Object.hasOwnProperty.call(message, "error")) {
                    object.error = $root.cormoran.fast_keymap.ErrorResponse.toObject(message.error, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "error";
                }
                if (message.snapshot != null && Object.hasOwnProperty.call(message, "snapshot")) {
                    object.snapshot = $root.cormoran.fast_keymap.Snapshot.toObject(message.snapshot, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "snapshot";
                }
                if (message.listBehaviors != null && Object.hasOwnProperty.call(message, "listBehaviors")) {
                    object.listBehaviors = $root.cormoran.fast_keymap.ListBehaviorsResponse.toObject(message.listBehaviors, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "listBehaviors";
                }
                if (message.getBehaviors != null && Object.hasOwnProperty.call(message, "getBehaviors")) {
                    object.getBehaviors = $root.cormoran.fast_keymap.GetBehaviorsResponse.toObject(message.getBehaviors, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "getBehaviors";
                }
                if (message.getLayer != null && Object.hasOwnProperty.call(message, "getLayer")) {
                    object.getLayer = $root.cormoran.fast_keymap.Layer.toObject(message.getLayer, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "getLayer";
                }
                if (message.getDefaultLayer != null && Object.hasOwnProperty.call(message, "getDefaultLayer")) {
                    object.getDefaultLayer = $root.cormoran.fast_keymap.Layer.toObject(message.getDefaultLayer, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "getDefaultLayer";
                }
                if (message.getEditedLayer != null && Object.hasOwnProperty.call(message, "getEditedLayer")) {
                    object.getEditedLayer = $root.cormoran.fast_keymap.EditedLayer.toObject(message.getEditedLayer, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "getEditedLayer";
                }
                if (message.getPhysicalLayouts != null && Object.hasOwnProperty.call(message, "getPhysicalLayouts")) {
                    object.getPhysicalLayouts = $root.cormoran.fast_keymap.PhysicalLayoutsResponse.toObject(message.getPhysicalLayouts, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "getPhysicalLayouts";
                }
                if (message.getPhysicalLayout != null && Object.hasOwnProperty.call(message, "getPhysicalLayout")) {
                    object.getPhysicalLayout = $root.cormoran.fast_keymap.PhysicalLayoutResponse.toObject(message.getPhysicalLayout, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "getPhysicalLayout";
                }
                if (message.getLayers != null && Object.hasOwnProperty.call(message, "getLayers")) {
                    object.getLayers = $root.cormoran.fast_keymap.GetLayersResponse.toObject(message.getLayers, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "getLayers";
                }
                if (message.getPending != null && Object.hasOwnProperty.call(message, "getPending")) {
                    object.getPending = $root.cormoran.fast_keymap.PendingResponse.toObject(message.getPending, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "getPending";
                }
                return object;
            };

            /**
             * Converts this Response to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.Response
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Response.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for Response
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.Response
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            Response.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.Response";
            };

            return Response;
        })();

        fast_keymap.GetLayerRequest = (function() {

            /**
             * Properties of a GetLayerRequest.
             * @memberof cormoran.fast_keymap
             * @interface IGetLayerRequest
             * @property {number|null} [layerId] GetLayerRequest layerId
             */

            /**
             * Constructs a new GetLayerRequest.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a GetLayerRequest.
             * @implements IGetLayerRequest
             * @constructor
             * @param {cormoran.fast_keymap.IGetLayerRequest=} [properties] Properties to set
             */
            function GetLayerRequest(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * GetLayerRequest layerId.
             * @member {number} layerId
             * @memberof cormoran.fast_keymap.GetLayerRequest
             * @instance
             */
            GetLayerRequest.prototype.layerId = 0;

            /**
             * Creates a new GetLayerRequest instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.GetLayerRequest
             * @static
             * @param {cormoran.fast_keymap.IGetLayerRequest=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.GetLayerRequest} GetLayerRequest instance
             */
            GetLayerRequest.create = function create(properties) {
                return new GetLayerRequest(properties);
            };

            /**
             * Encodes the specified GetLayerRequest message. Does not implicitly {@link cormoran.fast_keymap.GetLayerRequest.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.GetLayerRequest
             * @static
             * @param {cormoran.fast_keymap.IGetLayerRequest} message GetLayerRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetLayerRequest.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.layerId != null && Object.hasOwnProperty.call(message, "layerId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.layerId);
                return writer;
            };

            /**
             * Encodes the specified GetLayerRequest message, length delimited. Does not implicitly {@link cormoran.fast_keymap.GetLayerRequest.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.GetLayerRequest
             * @static
             * @param {cormoran.fast_keymap.IGetLayerRequest} message GetLayerRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetLayerRequest.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a GetLayerRequest message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.GetLayerRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.GetLayerRequest} GetLayerRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetLayerRequest.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.GetLayerRequest();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.layerId = reader.uint32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a GetLayerRequest message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.GetLayerRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.GetLayerRequest} GetLayerRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetLayerRequest.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a GetLayerRequest message.
             * @function verify
             * @memberof cormoran.fast_keymap.GetLayerRequest
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            GetLayerRequest.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.layerId != null && Object.hasOwnProperty.call(message, "layerId"))
                    if (!$util.isInteger(message.layerId))
                        return "layerId: integer expected";
                return null;
            };

            /**
             * Creates a GetLayerRequest message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.GetLayerRequest
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.GetLayerRequest} GetLayerRequest
             */
            GetLayerRequest.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.GetLayerRequest)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.GetLayerRequest: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.GetLayerRequest();
                if (object.layerId != null)
                    message.layerId = object.layerId >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a GetLayerRequest message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.GetLayerRequest
             * @static
             * @param {cormoran.fast_keymap.GetLayerRequest} message GetLayerRequest
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            GetLayerRequest.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults)
                    object.layerId = 0;
                if (message.layerId != null && Object.hasOwnProperty.call(message, "layerId"))
                    object.layerId = message.layerId;
                return object;
            };

            /**
             * Converts this GetLayerRequest to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.GetLayerRequest
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            GetLayerRequest.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for GetLayerRequest
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.GetLayerRequest
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            GetLayerRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.GetLayerRequest";
            };

            return GetLayerRequest;
        })();

        fast_keymap.GetLayersRequest = (function() {

            /**
             * Properties of a GetLayersRequest.
             * @memberof cormoran.fast_keymap
             * @interface IGetLayersRequest
             * @property {Array.<number>|null} [layerIds] GetLayersRequest layerIds
             */

            /**
             * Constructs a new GetLayersRequest.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a GetLayersRequest.
             * @implements IGetLayersRequest
             * @constructor
             * @param {cormoran.fast_keymap.IGetLayersRequest=} [properties] Properties to set
             */
            function GetLayersRequest(properties) {
                this.layerIds = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * GetLayersRequest layerIds.
             * @member {Array.<number>} layerIds
             * @memberof cormoran.fast_keymap.GetLayersRequest
             * @instance
             */
            GetLayersRequest.prototype.layerIds = $util.emptyArray;

            /**
             * Creates a new GetLayersRequest instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.GetLayersRequest
             * @static
             * @param {cormoran.fast_keymap.IGetLayersRequest=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.GetLayersRequest} GetLayersRequest instance
             */
            GetLayersRequest.create = function create(properties) {
                return new GetLayersRequest(properties);
            };

            /**
             * Encodes the specified GetLayersRequest message. Does not implicitly {@link cormoran.fast_keymap.GetLayersRequest.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.GetLayersRequest
             * @static
             * @param {cormoran.fast_keymap.IGetLayersRequest} message GetLayersRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetLayersRequest.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.layerIds != null && message.layerIds.length) {
                    writer.uint32(/* id 1, wireType 2 =*/10).fork();
                    for (let i = 0; i < message.layerIds.length; ++i)
                        writer.uint32(message.layerIds[i]);
                    writer.ldelim();
                }
                return writer;
            };

            /**
             * Encodes the specified GetLayersRequest message, length delimited. Does not implicitly {@link cormoran.fast_keymap.GetLayersRequest.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.GetLayersRequest
             * @static
             * @param {cormoran.fast_keymap.IGetLayersRequest} message GetLayersRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetLayersRequest.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a GetLayersRequest message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.GetLayersRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.GetLayersRequest} GetLayersRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetLayersRequest.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.GetLayersRequest();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            if (!(message.layerIds && message.layerIds.length))
                                message.layerIds = [];
                            if ((tag & 7) === 2) {
                                let end2 = reader.uint32() + reader.pos;
                                if (end2 > reader.len)
                                    throw RangeError("index out of range");
                                reader.len = end2;
                                while (reader.pos < end2)
                                    message.layerIds.push(reader.uint32());
                                if (reader.pos !== end2)
                                    throw RangeError("index out of range");
                                reader.len = end;
                            } else
                                message.layerIds.push(reader.uint32());
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a GetLayersRequest message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.GetLayersRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.GetLayersRequest} GetLayersRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetLayersRequest.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a GetLayersRequest message.
             * @function verify
             * @memberof cormoran.fast_keymap.GetLayersRequest
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            GetLayersRequest.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.layerIds != null && Object.hasOwnProperty.call(message, "layerIds")) {
                    if (!Array.isArray(message.layerIds))
                        return "layerIds: array expected";
                    for (let i = 0; i < message.layerIds.length; ++i)
                        if (!$util.isInteger(message.layerIds[i]))
                            return "layerIds: integer[] expected";
                }
                return null;
            };

            /**
             * Creates a GetLayersRequest message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.GetLayersRequest
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.GetLayersRequest} GetLayersRequest
             */
            GetLayersRequest.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.GetLayersRequest)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.GetLayersRequest: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.GetLayersRequest();
                if (object.layerIds) {
                    if (!Array.isArray(object.layerIds))
                        throw TypeError(".cormoran.fast_keymap.GetLayersRequest.layerIds: array expected");
                    message.layerIds = [];
                    for (let i = 0; i < object.layerIds.length; ++i)
                        message.layerIds[i] = object.layerIds[i] >>> 0;
                }
                return message;
            };

            /**
             * Creates a plain object from a GetLayersRequest message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.GetLayersRequest
             * @static
             * @param {cormoran.fast_keymap.GetLayersRequest} message GetLayersRequest
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            GetLayersRequest.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.layerIds = [];
                if (message.layerIds && message.layerIds.length) {
                    object.layerIds = [];
                    for (let j = 0; j < message.layerIds.length; ++j)
                        object.layerIds[j] = message.layerIds[j];
                }
                return object;
            };

            /**
             * Converts this GetLayersRequest to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.GetLayersRequest
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            GetLayersRequest.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for GetLayersRequest
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.GetLayersRequest
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            GetLayersRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.GetLayersRequest";
            };

            return GetLayersRequest;
        })();

        fast_keymap.GetLayersResponse = (function() {

            /**
             * Properties of a GetLayersResponse.
             * @memberof cormoran.fast_keymap
             * @interface IGetLayersResponse
             * @property {Array.<cormoran.fast_keymap.ILayer>|null} [layers] GetLayersResponse layers
             */

            /**
             * Constructs a new GetLayersResponse.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a GetLayersResponse.
             * @implements IGetLayersResponse
             * @constructor
             * @param {cormoran.fast_keymap.IGetLayersResponse=} [properties] Properties to set
             */
            function GetLayersResponse(properties) {
                this.layers = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * GetLayersResponse layers.
             * @member {Array.<cormoran.fast_keymap.ILayer>} layers
             * @memberof cormoran.fast_keymap.GetLayersResponse
             * @instance
             */
            GetLayersResponse.prototype.layers = $util.emptyArray;

            /**
             * Creates a new GetLayersResponse instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.GetLayersResponse
             * @static
             * @param {cormoran.fast_keymap.IGetLayersResponse=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.GetLayersResponse} GetLayersResponse instance
             */
            GetLayersResponse.create = function create(properties) {
                return new GetLayersResponse(properties);
            };

            /**
             * Encodes the specified GetLayersResponse message. Does not implicitly {@link cormoran.fast_keymap.GetLayersResponse.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.GetLayersResponse
             * @static
             * @param {cormoran.fast_keymap.IGetLayersResponse} message GetLayersResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetLayersResponse.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.layers != null && message.layers.length)
                    for (let i = 0; i < message.layers.length; ++i)
                        $root.cormoran.fast_keymap.Layer.encode(message.layers[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified GetLayersResponse message, length delimited. Does not implicitly {@link cormoran.fast_keymap.GetLayersResponse.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.GetLayersResponse
             * @static
             * @param {cormoran.fast_keymap.IGetLayersResponse} message GetLayersResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetLayersResponse.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a GetLayersResponse message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.GetLayersResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.GetLayersResponse} GetLayersResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetLayersResponse.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.GetLayersResponse();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            if (!(message.layers && message.layers.length))
                                message.layers = [];
                            message.layers.push($root.cormoran.fast_keymap.Layer.decode(reader, reader.uint32(), undefined, long + 1));
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a GetLayersResponse message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.GetLayersResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.GetLayersResponse} GetLayersResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetLayersResponse.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a GetLayersResponse message.
             * @function verify
             * @memberof cormoran.fast_keymap.GetLayersResponse
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            GetLayersResponse.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.layers != null && Object.hasOwnProperty.call(message, "layers")) {
                    if (!Array.isArray(message.layers))
                        return "layers: array expected";
                    for (let i = 0; i < message.layers.length; ++i) {
                        let error = $root.cormoran.fast_keymap.Layer.verify(message.layers[i], long + 1);
                        if (error)
                            return "layers." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a GetLayersResponse message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.GetLayersResponse
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.GetLayersResponse} GetLayersResponse
             */
            GetLayersResponse.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.GetLayersResponse)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.GetLayersResponse: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.GetLayersResponse();
                if (object.layers) {
                    if (!Array.isArray(object.layers))
                        throw TypeError(".cormoran.fast_keymap.GetLayersResponse.layers: array expected");
                    message.layers = [];
                    for (let i = 0; i < object.layers.length; ++i) {
                        if (!$util.isObject(object.layers[i]))
                            throw TypeError(".cormoran.fast_keymap.GetLayersResponse.layers: object expected");
                        message.layers[i] = $root.cormoran.fast_keymap.Layer.fromObject(object.layers[i], long + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a GetLayersResponse message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.GetLayersResponse
             * @static
             * @param {cormoran.fast_keymap.GetLayersResponse} message GetLayersResponse
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            GetLayersResponse.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.layers = [];
                if (message.layers && message.layers.length) {
                    object.layers = [];
                    for (let j = 0; j < message.layers.length; ++j)
                        object.layers[j] = $root.cormoran.fast_keymap.Layer.toObject(message.layers[j], options, q + 1);
                }
                return object;
            };

            /**
             * Converts this GetLayersResponse to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.GetLayersResponse
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            GetLayersResponse.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for GetLayersResponse
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.GetLayersResponse
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            GetLayersResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.GetLayersResponse";
            };

            return GetLayersResponse;
        })();

        /**
         * ErrorCode enum.
         * @name cormoran.fast_keymap.ErrorCode
         * @enum {number}
         * @property {number} ERR_GENERIC=0 ERR_GENERIC value
         * @property {number} ERR_INVALID_LAYER=1 ERR_INVALID_LAYER value
         * @property {number} ERR_INVALID_BEHAVIOR=2 ERR_INVALID_BEHAVIOR value
         * @property {number} ERR_INVALID_LAYOUT=3 ERR_INVALID_LAYOUT value
         */
        fast_keymap.ErrorCode = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "ERR_GENERIC"] = 0;
            values[valuesById[1] = "ERR_INVALID_LAYER"] = 1;
            values[valuesById[2] = "ERR_INVALID_BEHAVIOR"] = 2;
            values[valuesById[3] = "ERR_INVALID_LAYOUT"] = 3;
            return values;
        })();

        fast_keymap.ErrorResponse = (function() {

            /**
             * Properties of an ErrorResponse.
             * @memberof cormoran.fast_keymap
             * @interface IErrorResponse
             * @property {cormoran.fast_keymap.ErrorCode|null} [code] ErrorResponse code
             */

            /**
             * Constructs a new ErrorResponse.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents an ErrorResponse.
             * @implements IErrorResponse
             * @constructor
             * @param {cormoran.fast_keymap.IErrorResponse=} [properties] Properties to set
             */
            function ErrorResponse(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * ErrorResponse code.
             * @member {cormoran.fast_keymap.ErrorCode} code
             * @memberof cormoran.fast_keymap.ErrorResponse
             * @instance
             */
            ErrorResponse.prototype.code = 0;

            /**
             * Creates a new ErrorResponse instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.ErrorResponse
             * @static
             * @param {cormoran.fast_keymap.IErrorResponse=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.ErrorResponse} ErrorResponse instance
             */
            ErrorResponse.create = function create(properties) {
                return new ErrorResponse(properties);
            };

            /**
             * Encodes the specified ErrorResponse message. Does not implicitly {@link cormoran.fast_keymap.ErrorResponse.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.ErrorResponse
             * @static
             * @param {cormoran.fast_keymap.IErrorResponse} message ErrorResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ErrorResponse.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.code);
                return writer;
            };

            /**
             * Encodes the specified ErrorResponse message, length delimited. Does not implicitly {@link cormoran.fast_keymap.ErrorResponse.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.ErrorResponse
             * @static
             * @param {cormoran.fast_keymap.IErrorResponse} message ErrorResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ErrorResponse.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes an ErrorResponse message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.ErrorResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.ErrorResponse} ErrorResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ErrorResponse.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.ErrorResponse();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.code = reader.int32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes an ErrorResponse message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.ErrorResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.ErrorResponse} ErrorResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ErrorResponse.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies an ErrorResponse message.
             * @function verify
             * @memberof cormoran.fast_keymap.ErrorResponse
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            ErrorResponse.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                    switch (message.code) {
                    default:
                        return "code: enum value expected";
                    case 0:
                    case 1:
                    case 2:
                    case 3:
                        break;
                    }
                return null;
            };

            /**
             * Creates an ErrorResponse message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.ErrorResponse
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.ErrorResponse} ErrorResponse
             */
            ErrorResponse.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.ErrorResponse)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.ErrorResponse: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.ErrorResponse();
                switch (object.code) {
                default:
                    if (typeof object.code === "number") {
                        message.code = object.code;
                        break;
                    }
                    break;
                case "ERR_GENERIC":
                case 0:
                    message.code = 0;
                    break;
                case "ERR_INVALID_LAYER":
                case 1:
                    message.code = 1;
                    break;
                case "ERR_INVALID_BEHAVIOR":
                case 2:
                    message.code = 2;
                    break;
                case "ERR_INVALID_LAYOUT":
                case 3:
                    message.code = 3;
                    break;
                }
                return message;
            };

            /**
             * Creates a plain object from an ErrorResponse message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.ErrorResponse
             * @static
             * @param {cormoran.fast_keymap.ErrorResponse} message ErrorResponse
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ErrorResponse.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults)
                    object.code = options.enums === String ? "ERR_GENERIC" : 0;
                if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                    object.code = options.enums === String ? $root.cormoran.fast_keymap.ErrorCode[message.code] === undefined ? message.code : $root.cormoran.fast_keymap.ErrorCode[message.code] : message.code;
                return object;
            };

            /**
             * Converts this ErrorResponse to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.ErrorResponse
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ErrorResponse.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for ErrorResponse
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.ErrorResponse
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            ErrorResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.ErrorResponse";
            };

            return ErrorResponse;
        })();

        fast_keymap.Snapshot = (function() {

            /**
             * Properties of a Snapshot.
             * @memberof cormoran.fast_keymap
             * @interface ISnapshot
             * @property {number|null} [definitionVersion] Snapshot definitionVersion
             * @property {number|null} [behaviorsFp] Snapshot behaviorsFp
             * @property {number|null} [defaultKeymapFp] Snapshot defaultKeymapFp
             * @property {number|null} [keymapFp] Snapshot keymapFp
             * @property {number|null} [physicalLayoutFp] Snapshot physicalLayoutFp
             * @property {number|null} [behaviorCount] Snapshot behaviorCount
             * @property {number|null} [maxLayerNameLength] Snapshot maxLayerNameLength
             * @property {number|null} [availableLayers] Snapshot availableLayers
             * @property {number|null} [activeLayoutIndex] Snapshot activeLayoutIndex
             * @property {Array.<cormoran.fast_keymap.ILayerFingerprint>|null} [layers] Snapshot layers
             * @property {number|null} [defFpBits] Snapshot defFpBits
             */

            /**
             * Constructs a new Snapshot.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a Snapshot.
             * @implements ISnapshot
             * @constructor
             * @param {cormoran.fast_keymap.ISnapshot=} [properties] Properties to set
             */
            function Snapshot(properties) {
                this.layers = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Snapshot definitionVersion.
             * @member {number} definitionVersion
             * @memberof cormoran.fast_keymap.Snapshot
             * @instance
             */
            Snapshot.prototype.definitionVersion = 0;

            /**
             * Snapshot behaviorsFp.
             * @member {number} behaviorsFp
             * @memberof cormoran.fast_keymap.Snapshot
             * @instance
             */
            Snapshot.prototype.behaviorsFp = 0;

            /**
             * Snapshot defaultKeymapFp.
             * @member {number} defaultKeymapFp
             * @memberof cormoran.fast_keymap.Snapshot
             * @instance
             */
            Snapshot.prototype.defaultKeymapFp = 0;

            /**
             * Snapshot keymapFp.
             * @member {number} keymapFp
             * @memberof cormoran.fast_keymap.Snapshot
             * @instance
             */
            Snapshot.prototype.keymapFp = 0;

            /**
             * Snapshot physicalLayoutFp.
             * @member {number} physicalLayoutFp
             * @memberof cormoran.fast_keymap.Snapshot
             * @instance
             */
            Snapshot.prototype.physicalLayoutFp = 0;

            /**
             * Snapshot behaviorCount.
             * @member {number} behaviorCount
             * @memberof cormoran.fast_keymap.Snapshot
             * @instance
             */
            Snapshot.prototype.behaviorCount = 0;

            /**
             * Snapshot maxLayerNameLength.
             * @member {number} maxLayerNameLength
             * @memberof cormoran.fast_keymap.Snapshot
             * @instance
             */
            Snapshot.prototype.maxLayerNameLength = 0;

            /**
             * Snapshot availableLayers.
             * @member {number} availableLayers
             * @memberof cormoran.fast_keymap.Snapshot
             * @instance
             */
            Snapshot.prototype.availableLayers = 0;

            /**
             * Snapshot activeLayoutIndex.
             * @member {number} activeLayoutIndex
             * @memberof cormoran.fast_keymap.Snapshot
             * @instance
             */
            Snapshot.prototype.activeLayoutIndex = 0;

            /**
             * Snapshot layers.
             * @member {Array.<cormoran.fast_keymap.ILayerFingerprint>} layers
             * @memberof cormoran.fast_keymap.Snapshot
             * @instance
             */
            Snapshot.prototype.layers = $util.emptyArray;

            /**
             * Snapshot defFpBits.
             * @member {number} defFpBits
             * @memberof cormoran.fast_keymap.Snapshot
             * @instance
             */
            Snapshot.prototype.defFpBits = 0;

            /**
             * Creates a new Snapshot instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.Snapshot
             * @static
             * @param {cormoran.fast_keymap.ISnapshot=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.Snapshot} Snapshot instance
             */
            Snapshot.create = function create(properties) {
                return new Snapshot(properties);
            };

            /**
             * Encodes the specified Snapshot message. Does not implicitly {@link cormoran.fast_keymap.Snapshot.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.Snapshot
             * @static
             * @param {cormoran.fast_keymap.ISnapshot} message Snapshot message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Snapshot.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.definitionVersion != null && Object.hasOwnProperty.call(message, "definitionVersion"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.definitionVersion);
                if (message.behaviorsFp != null && Object.hasOwnProperty.call(message, "behaviorsFp"))
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.behaviorsFp);
                if (message.defaultKeymapFp != null && Object.hasOwnProperty.call(message, "defaultKeymapFp"))
                    writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.defaultKeymapFp);
                if (message.keymapFp != null && Object.hasOwnProperty.call(message, "keymapFp"))
                    writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.keymapFp);
                if (message.physicalLayoutFp != null && Object.hasOwnProperty.call(message, "physicalLayoutFp"))
                    writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.physicalLayoutFp);
                if (message.behaviorCount != null && Object.hasOwnProperty.call(message, "behaviorCount"))
                    writer.uint32(/* id 6, wireType 0 =*/48).uint32(message.behaviorCount);
                if (message.maxLayerNameLength != null && Object.hasOwnProperty.call(message, "maxLayerNameLength"))
                    writer.uint32(/* id 7, wireType 0 =*/56).uint32(message.maxLayerNameLength);
                if (message.availableLayers != null && Object.hasOwnProperty.call(message, "availableLayers"))
                    writer.uint32(/* id 8, wireType 0 =*/64).uint32(message.availableLayers);
                if (message.activeLayoutIndex != null && Object.hasOwnProperty.call(message, "activeLayoutIndex"))
                    writer.uint32(/* id 9, wireType 0 =*/72).uint32(message.activeLayoutIndex);
                if (message.layers != null && message.layers.length)
                    for (let i = 0; i < message.layers.length; ++i)
                        $root.cormoran.fast_keymap.LayerFingerprint.encode(message.layers[i], writer.uint32(/* id 10, wireType 2 =*/82).fork(), q + 1).ldelim();
                if (message.defFpBits != null && Object.hasOwnProperty.call(message, "defFpBits"))
                    writer.uint32(/* id 11, wireType 0 =*/88).uint32(message.defFpBits);
                return writer;
            };

            /**
             * Encodes the specified Snapshot message, length delimited. Does not implicitly {@link cormoran.fast_keymap.Snapshot.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.Snapshot
             * @static
             * @param {cormoran.fast_keymap.ISnapshot} message Snapshot message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Snapshot.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Snapshot message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.Snapshot
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.Snapshot} Snapshot
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Snapshot.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.Snapshot();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.definitionVersion = reader.uint32();
                            break;
                        }
                    case 2: {
                            message.behaviorsFp = reader.uint32();
                            break;
                        }
                    case 3: {
                            message.defaultKeymapFp = reader.uint32();
                            break;
                        }
                    case 4: {
                            message.keymapFp = reader.uint32();
                            break;
                        }
                    case 5: {
                            message.physicalLayoutFp = reader.uint32();
                            break;
                        }
                    case 6: {
                            message.behaviorCount = reader.uint32();
                            break;
                        }
                    case 7: {
                            message.maxLayerNameLength = reader.uint32();
                            break;
                        }
                    case 8: {
                            message.availableLayers = reader.uint32();
                            break;
                        }
                    case 9: {
                            message.activeLayoutIndex = reader.uint32();
                            break;
                        }
                    case 10: {
                            if (!(message.layers && message.layers.length))
                                message.layers = [];
                            message.layers.push($root.cormoran.fast_keymap.LayerFingerprint.decode(reader, reader.uint32(), undefined, long + 1));
                            break;
                        }
                    case 11: {
                            message.defFpBits = reader.uint32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a Snapshot message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.Snapshot
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.Snapshot} Snapshot
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Snapshot.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Snapshot message.
             * @function verify
             * @memberof cormoran.fast_keymap.Snapshot
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Snapshot.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.definitionVersion != null && Object.hasOwnProperty.call(message, "definitionVersion"))
                    if (!$util.isInteger(message.definitionVersion))
                        return "definitionVersion: integer expected";
                if (message.behaviorsFp != null && Object.hasOwnProperty.call(message, "behaviorsFp"))
                    if (!$util.isInteger(message.behaviorsFp))
                        return "behaviorsFp: integer expected";
                if (message.defaultKeymapFp != null && Object.hasOwnProperty.call(message, "defaultKeymapFp"))
                    if (!$util.isInteger(message.defaultKeymapFp))
                        return "defaultKeymapFp: integer expected";
                if (message.keymapFp != null && Object.hasOwnProperty.call(message, "keymapFp"))
                    if (!$util.isInteger(message.keymapFp))
                        return "keymapFp: integer expected";
                if (message.physicalLayoutFp != null && Object.hasOwnProperty.call(message, "physicalLayoutFp"))
                    if (!$util.isInteger(message.physicalLayoutFp))
                        return "physicalLayoutFp: integer expected";
                if (message.behaviorCount != null && Object.hasOwnProperty.call(message, "behaviorCount"))
                    if (!$util.isInteger(message.behaviorCount))
                        return "behaviorCount: integer expected";
                if (message.maxLayerNameLength != null && Object.hasOwnProperty.call(message, "maxLayerNameLength"))
                    if (!$util.isInteger(message.maxLayerNameLength))
                        return "maxLayerNameLength: integer expected";
                if (message.availableLayers != null && Object.hasOwnProperty.call(message, "availableLayers"))
                    if (!$util.isInteger(message.availableLayers))
                        return "availableLayers: integer expected";
                if (message.activeLayoutIndex != null && Object.hasOwnProperty.call(message, "activeLayoutIndex"))
                    if (!$util.isInteger(message.activeLayoutIndex))
                        return "activeLayoutIndex: integer expected";
                if (message.layers != null && Object.hasOwnProperty.call(message, "layers")) {
                    if (!Array.isArray(message.layers))
                        return "layers: array expected";
                    for (let i = 0; i < message.layers.length; ++i) {
                        let error = $root.cormoran.fast_keymap.LayerFingerprint.verify(message.layers[i], long + 1);
                        if (error)
                            return "layers." + error;
                    }
                }
                if (message.defFpBits != null && Object.hasOwnProperty.call(message, "defFpBits"))
                    if (!$util.isInteger(message.defFpBits))
                        return "defFpBits: integer expected";
                return null;
            };

            /**
             * Creates a Snapshot message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.Snapshot
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.Snapshot} Snapshot
             */
            Snapshot.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.Snapshot)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.Snapshot: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.Snapshot();
                if (object.definitionVersion != null)
                    message.definitionVersion = object.definitionVersion >>> 0;
                if (object.behaviorsFp != null)
                    message.behaviorsFp = object.behaviorsFp >>> 0;
                if (object.defaultKeymapFp != null)
                    message.defaultKeymapFp = object.defaultKeymapFp >>> 0;
                if (object.keymapFp != null)
                    message.keymapFp = object.keymapFp >>> 0;
                if (object.physicalLayoutFp != null)
                    message.physicalLayoutFp = object.physicalLayoutFp >>> 0;
                if (object.behaviorCount != null)
                    message.behaviorCount = object.behaviorCount >>> 0;
                if (object.maxLayerNameLength != null)
                    message.maxLayerNameLength = object.maxLayerNameLength >>> 0;
                if (object.availableLayers != null)
                    message.availableLayers = object.availableLayers >>> 0;
                if (object.activeLayoutIndex != null)
                    message.activeLayoutIndex = object.activeLayoutIndex >>> 0;
                if (object.layers) {
                    if (!Array.isArray(object.layers))
                        throw TypeError(".cormoran.fast_keymap.Snapshot.layers: array expected");
                    message.layers = [];
                    for (let i = 0; i < object.layers.length; ++i) {
                        if (!$util.isObject(object.layers[i]))
                            throw TypeError(".cormoran.fast_keymap.Snapshot.layers: object expected");
                        message.layers[i] = $root.cormoran.fast_keymap.LayerFingerprint.fromObject(object.layers[i], long + 1);
                    }
                }
                if (object.defFpBits != null)
                    message.defFpBits = object.defFpBits >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a Snapshot message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.Snapshot
             * @static
             * @param {cormoran.fast_keymap.Snapshot} message Snapshot
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Snapshot.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.layers = [];
                if (options.defaults) {
                    object.definitionVersion = 0;
                    object.behaviorsFp = 0;
                    object.defaultKeymapFp = 0;
                    object.keymapFp = 0;
                    object.physicalLayoutFp = 0;
                    object.behaviorCount = 0;
                    object.maxLayerNameLength = 0;
                    object.availableLayers = 0;
                    object.activeLayoutIndex = 0;
                    object.defFpBits = 0;
                }
                if (message.definitionVersion != null && Object.hasOwnProperty.call(message, "definitionVersion"))
                    object.definitionVersion = message.definitionVersion;
                if (message.behaviorsFp != null && Object.hasOwnProperty.call(message, "behaviorsFp"))
                    object.behaviorsFp = message.behaviorsFp;
                if (message.defaultKeymapFp != null && Object.hasOwnProperty.call(message, "defaultKeymapFp"))
                    object.defaultKeymapFp = message.defaultKeymapFp;
                if (message.keymapFp != null && Object.hasOwnProperty.call(message, "keymapFp"))
                    object.keymapFp = message.keymapFp;
                if (message.physicalLayoutFp != null && Object.hasOwnProperty.call(message, "physicalLayoutFp"))
                    object.physicalLayoutFp = message.physicalLayoutFp;
                if (message.behaviorCount != null && Object.hasOwnProperty.call(message, "behaviorCount"))
                    object.behaviorCount = message.behaviorCount;
                if (message.maxLayerNameLength != null && Object.hasOwnProperty.call(message, "maxLayerNameLength"))
                    object.maxLayerNameLength = message.maxLayerNameLength;
                if (message.availableLayers != null && Object.hasOwnProperty.call(message, "availableLayers"))
                    object.availableLayers = message.availableLayers;
                if (message.activeLayoutIndex != null && Object.hasOwnProperty.call(message, "activeLayoutIndex"))
                    object.activeLayoutIndex = message.activeLayoutIndex;
                if (message.layers && message.layers.length) {
                    object.layers = [];
                    for (let j = 0; j < message.layers.length; ++j)
                        object.layers[j] = $root.cormoran.fast_keymap.LayerFingerprint.toObject(message.layers[j], options, q + 1);
                }
                if (message.defFpBits != null && Object.hasOwnProperty.call(message, "defFpBits"))
                    object.defFpBits = message.defFpBits;
                return object;
            };

            /**
             * Converts this Snapshot to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.Snapshot
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Snapshot.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for Snapshot
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.Snapshot
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            Snapshot.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.Snapshot";
            };

            return Snapshot;
        })();

        fast_keymap.LayerFingerprint = (function() {

            /**
             * Properties of a LayerFingerprint.
             * @memberof cormoran.fast_keymap
             * @interface ILayerFingerprint
             * @property {number|null} [id] LayerFingerprint id
             * @property {string|null} [name] LayerFingerprint name
             * @property {number|null} [bindingCount] LayerFingerprint bindingCount
             * @property {number|null} [fp] LayerFingerprint fp
             * @property {number|null} [defaultFp] LayerFingerprint defaultFp
             * @property {number|null} [editedCount] LayerFingerprint editedCount
             */

            /**
             * Constructs a new LayerFingerprint.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a LayerFingerprint.
             * @implements ILayerFingerprint
             * @constructor
             * @param {cormoran.fast_keymap.ILayerFingerprint=} [properties] Properties to set
             */
            function LayerFingerprint(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * LayerFingerprint id.
             * @member {number} id
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @instance
             */
            LayerFingerprint.prototype.id = 0;

            /**
             * LayerFingerprint name.
             * @member {string} name
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @instance
             */
            LayerFingerprint.prototype.name = "";

            /**
             * LayerFingerprint bindingCount.
             * @member {number} bindingCount
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @instance
             */
            LayerFingerprint.prototype.bindingCount = 0;

            /**
             * LayerFingerprint fp.
             * @member {number} fp
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @instance
             */
            LayerFingerprint.prototype.fp = 0;

            /**
             * LayerFingerprint defaultFp.
             * @member {number} defaultFp
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @instance
             */
            LayerFingerprint.prototype.defaultFp = 0;

            /**
             * LayerFingerprint editedCount.
             * @member {number} editedCount
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @instance
             */
            LayerFingerprint.prototype.editedCount = 0;

            /**
             * Creates a new LayerFingerprint instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @static
             * @param {cormoran.fast_keymap.ILayerFingerprint=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.LayerFingerprint} LayerFingerprint instance
             */
            LayerFingerprint.create = function create(properties) {
                return new LayerFingerprint(properties);
            };

            /**
             * Encodes the specified LayerFingerprint message. Does not implicitly {@link cormoran.fast_keymap.LayerFingerprint.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @static
             * @param {cormoran.fast_keymap.ILayerFingerprint} message LayerFingerprint message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            LayerFingerprint.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.id);
                if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
                if (message.bindingCount != null && Object.hasOwnProperty.call(message, "bindingCount"))
                    writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.bindingCount);
                if (message.fp != null && Object.hasOwnProperty.call(message, "fp"))
                    writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.fp);
                if (message.defaultFp != null && Object.hasOwnProperty.call(message, "defaultFp"))
                    writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.defaultFp);
                if (message.editedCount != null && Object.hasOwnProperty.call(message, "editedCount"))
                    writer.uint32(/* id 6, wireType 0 =*/48).uint32(message.editedCount);
                return writer;
            };

            /**
             * Encodes the specified LayerFingerprint message, length delimited. Does not implicitly {@link cormoran.fast_keymap.LayerFingerprint.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @static
             * @param {cormoran.fast_keymap.ILayerFingerprint} message LayerFingerprint message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            LayerFingerprint.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a LayerFingerprint message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.LayerFingerprint} LayerFingerprint
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            LayerFingerprint.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.LayerFingerprint();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.id = reader.uint32();
                            break;
                        }
                    case 2: {
                            message.name = reader.string();
                            break;
                        }
                    case 3: {
                            message.bindingCount = reader.uint32();
                            break;
                        }
                    case 4: {
                            message.fp = reader.uint32();
                            break;
                        }
                    case 5: {
                            message.defaultFp = reader.uint32();
                            break;
                        }
                    case 6: {
                            message.editedCount = reader.uint32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a LayerFingerprint message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.LayerFingerprint} LayerFingerprint
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            LayerFingerprint.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a LayerFingerprint message.
             * @function verify
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            LayerFingerprint.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    if (!$util.isInteger(message.id))
                        return "id: integer expected";
                if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                    if (!$util.isString(message.name))
                        return "name: string expected";
                if (message.bindingCount != null && Object.hasOwnProperty.call(message, "bindingCount"))
                    if (!$util.isInteger(message.bindingCount))
                        return "bindingCount: integer expected";
                if (message.fp != null && Object.hasOwnProperty.call(message, "fp"))
                    if (!$util.isInteger(message.fp))
                        return "fp: integer expected";
                if (message.defaultFp != null && Object.hasOwnProperty.call(message, "defaultFp"))
                    if (!$util.isInteger(message.defaultFp))
                        return "defaultFp: integer expected";
                if (message.editedCount != null && Object.hasOwnProperty.call(message, "editedCount"))
                    if (!$util.isInteger(message.editedCount))
                        return "editedCount: integer expected";
                return null;
            };

            /**
             * Creates a LayerFingerprint message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.LayerFingerprint} LayerFingerprint
             */
            LayerFingerprint.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.LayerFingerprint)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.LayerFingerprint: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.LayerFingerprint();
                if (object.id != null)
                    message.id = object.id >>> 0;
                if (object.name != null)
                    message.name = String(object.name);
                if (object.bindingCount != null)
                    message.bindingCount = object.bindingCount >>> 0;
                if (object.fp != null)
                    message.fp = object.fp >>> 0;
                if (object.defaultFp != null)
                    message.defaultFp = object.defaultFp >>> 0;
                if (object.editedCount != null)
                    message.editedCount = object.editedCount >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a LayerFingerprint message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @static
             * @param {cormoran.fast_keymap.LayerFingerprint} message LayerFingerprint
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            LayerFingerprint.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.id = 0;
                    object.name = "";
                    object.bindingCount = 0;
                    object.fp = 0;
                    object.defaultFp = 0;
                    object.editedCount = 0;
                }
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    object.id = message.id;
                if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message.bindingCount != null && Object.hasOwnProperty.call(message, "bindingCount"))
                    object.bindingCount = message.bindingCount;
                if (message.fp != null && Object.hasOwnProperty.call(message, "fp"))
                    object.fp = message.fp;
                if (message.defaultFp != null && Object.hasOwnProperty.call(message, "defaultFp"))
                    object.defaultFp = message.defaultFp;
                if (message.editedCount != null && Object.hasOwnProperty.call(message, "editedCount"))
                    object.editedCount = message.editedCount;
                return object;
            };

            /**
             * Converts this LayerFingerprint to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            LayerFingerprint.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for LayerFingerprint
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.LayerFingerprint
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            LayerFingerprint.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.LayerFingerprint";
            };

            return LayerFingerprint;
        })();

        /**
         * BehaviorDetailsMode enum.
         * @name cormoran.fast_keymap.BehaviorDetailsMode
         * @enum {number}
         * @property {number} BEHAVIOR_DETAILS_NONE=0 BEHAVIOR_DETAILS_NONE value
         * @property {number} BEHAVIOR_DETAILS_CUSTOM=1 BEHAVIOR_DETAILS_CUSTOM value
         * @property {number} BEHAVIOR_DETAILS_ALL=2 BEHAVIOR_DETAILS_ALL value
         */
        fast_keymap.BehaviorDetailsMode = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "BEHAVIOR_DETAILS_NONE"] = 0;
            values[valuesById[1] = "BEHAVIOR_DETAILS_CUSTOM"] = 1;
            values[valuesById[2] = "BEHAVIOR_DETAILS_ALL"] = 2;
            return values;
        })();

        fast_keymap.ListBehaviorsRequest = (function() {

            /**
             * Properties of a ListBehaviorsRequest.
             * @memberof cormoran.fast_keymap
             * @interface IListBehaviorsRequest
             * @property {cormoran.fast_keymap.BehaviorDetailsMode|null} [details] ListBehaviorsRequest details
             * @property {boolean|null} [includeAlias] ListBehaviorsRequest includeAlias
             * @property {boolean|null} [excludeDisplayName] ListBehaviorsRequest excludeDisplayName
             */

            /**
             * Constructs a new ListBehaviorsRequest.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a ListBehaviorsRequest.
             * @implements IListBehaviorsRequest
             * @constructor
             * @param {cormoran.fast_keymap.IListBehaviorsRequest=} [properties] Properties to set
             */
            function ListBehaviorsRequest(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * ListBehaviorsRequest details.
             * @member {cormoran.fast_keymap.BehaviorDetailsMode} details
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @instance
             */
            ListBehaviorsRequest.prototype.details = 0;

            /**
             * ListBehaviorsRequest includeAlias.
             * @member {boolean} includeAlias
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @instance
             */
            ListBehaviorsRequest.prototype.includeAlias = false;

            /**
             * ListBehaviorsRequest excludeDisplayName.
             * @member {boolean} excludeDisplayName
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @instance
             */
            ListBehaviorsRequest.prototype.excludeDisplayName = false;

            /**
             * Creates a new ListBehaviorsRequest instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @static
             * @param {cormoran.fast_keymap.IListBehaviorsRequest=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.ListBehaviorsRequest} ListBehaviorsRequest instance
             */
            ListBehaviorsRequest.create = function create(properties) {
                return new ListBehaviorsRequest(properties);
            };

            /**
             * Encodes the specified ListBehaviorsRequest message. Does not implicitly {@link cormoran.fast_keymap.ListBehaviorsRequest.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @static
             * @param {cormoran.fast_keymap.IListBehaviorsRequest} message ListBehaviorsRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ListBehaviorsRequest.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.details != null && Object.hasOwnProperty.call(message, "details"))
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.details);
                if (message.includeAlias != null && Object.hasOwnProperty.call(message, "includeAlias"))
                    writer.uint32(/* id 2, wireType 0 =*/16).bool(message.includeAlias);
                if (message.excludeDisplayName != null && Object.hasOwnProperty.call(message, "excludeDisplayName"))
                    writer.uint32(/* id 3, wireType 0 =*/24).bool(message.excludeDisplayName);
                return writer;
            };

            /**
             * Encodes the specified ListBehaviorsRequest message, length delimited. Does not implicitly {@link cormoran.fast_keymap.ListBehaviorsRequest.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @static
             * @param {cormoran.fast_keymap.IListBehaviorsRequest} message ListBehaviorsRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ListBehaviorsRequest.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a ListBehaviorsRequest message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.ListBehaviorsRequest} ListBehaviorsRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ListBehaviorsRequest.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.ListBehaviorsRequest();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.details = reader.int32();
                            break;
                        }
                    case 2: {
                            message.includeAlias = reader.bool();
                            break;
                        }
                    case 3: {
                            message.excludeDisplayName = reader.bool();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a ListBehaviorsRequest message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.ListBehaviorsRequest} ListBehaviorsRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ListBehaviorsRequest.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a ListBehaviorsRequest message.
             * @function verify
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            ListBehaviorsRequest.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.details != null && Object.hasOwnProperty.call(message, "details"))
                    switch (message.details) {
                    default:
                        return "details: enum value expected";
                    case 0:
                    case 1:
                    case 2:
                        break;
                    }
                if (message.includeAlias != null && Object.hasOwnProperty.call(message, "includeAlias"))
                    if (typeof message.includeAlias !== "boolean")
                        return "includeAlias: boolean expected";
                if (message.excludeDisplayName != null && Object.hasOwnProperty.call(message, "excludeDisplayName"))
                    if (typeof message.excludeDisplayName !== "boolean")
                        return "excludeDisplayName: boolean expected";
                return null;
            };

            /**
             * Creates a ListBehaviorsRequest message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.ListBehaviorsRequest} ListBehaviorsRequest
             */
            ListBehaviorsRequest.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.ListBehaviorsRequest)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.ListBehaviorsRequest: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.ListBehaviorsRequest();
                switch (object.details) {
                default:
                    if (typeof object.details === "number") {
                        message.details = object.details;
                        break;
                    }
                    break;
                case "BEHAVIOR_DETAILS_NONE":
                case 0:
                    message.details = 0;
                    break;
                case "BEHAVIOR_DETAILS_CUSTOM":
                case 1:
                    message.details = 1;
                    break;
                case "BEHAVIOR_DETAILS_ALL":
                case 2:
                    message.details = 2;
                    break;
                }
                if (object.includeAlias != null)
                    message.includeAlias = Boolean(object.includeAlias);
                if (object.excludeDisplayName != null)
                    message.excludeDisplayName = Boolean(object.excludeDisplayName);
                return message;
            };

            /**
             * Creates a plain object from a ListBehaviorsRequest message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @static
             * @param {cormoran.fast_keymap.ListBehaviorsRequest} message ListBehaviorsRequest
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ListBehaviorsRequest.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.details = options.enums === String ? "BEHAVIOR_DETAILS_NONE" : 0;
                    object.includeAlias = false;
                    object.excludeDisplayName = false;
                }
                if (message.details != null && Object.hasOwnProperty.call(message, "details"))
                    object.details = options.enums === String ? $root.cormoran.fast_keymap.BehaviorDetailsMode[message.details] === undefined ? message.details : $root.cormoran.fast_keymap.BehaviorDetailsMode[message.details] : message.details;
                if (message.includeAlias != null && Object.hasOwnProperty.call(message, "includeAlias"))
                    object.includeAlias = message.includeAlias;
                if (message.excludeDisplayName != null && Object.hasOwnProperty.call(message, "excludeDisplayName"))
                    object.excludeDisplayName = message.excludeDisplayName;
                return object;
            };

            /**
             * Converts this ListBehaviorsRequest to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ListBehaviorsRequest.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for ListBehaviorsRequest
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.ListBehaviorsRequest
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            ListBehaviorsRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.ListBehaviorsRequest";
            };

            return ListBehaviorsRequest;
        })();

        fast_keymap.ListBehaviorsResponse = (function() {

            /**
             * Properties of a ListBehaviorsResponse.
             * @memberof cormoran.fast_keymap
             * @interface IListBehaviorsResponse
             * @property {Array.<cormoran.fast_keymap.IBehaviorSummary>|null} [behaviors] ListBehaviorsResponse behaviors
             */

            /**
             * Constructs a new ListBehaviorsResponse.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a ListBehaviorsResponse.
             * @implements IListBehaviorsResponse
             * @constructor
             * @param {cormoran.fast_keymap.IListBehaviorsResponse=} [properties] Properties to set
             */
            function ListBehaviorsResponse(properties) {
                this.behaviors = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * ListBehaviorsResponse behaviors.
             * @member {Array.<cormoran.fast_keymap.IBehaviorSummary>} behaviors
             * @memberof cormoran.fast_keymap.ListBehaviorsResponse
             * @instance
             */
            ListBehaviorsResponse.prototype.behaviors = $util.emptyArray;

            /**
             * Creates a new ListBehaviorsResponse instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.ListBehaviorsResponse
             * @static
             * @param {cormoran.fast_keymap.IListBehaviorsResponse=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.ListBehaviorsResponse} ListBehaviorsResponse instance
             */
            ListBehaviorsResponse.create = function create(properties) {
                return new ListBehaviorsResponse(properties);
            };

            /**
             * Encodes the specified ListBehaviorsResponse message. Does not implicitly {@link cormoran.fast_keymap.ListBehaviorsResponse.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.ListBehaviorsResponse
             * @static
             * @param {cormoran.fast_keymap.IListBehaviorsResponse} message ListBehaviorsResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ListBehaviorsResponse.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.behaviors != null && message.behaviors.length)
                    for (let i = 0; i < message.behaviors.length; ++i)
                        $root.cormoran.fast_keymap.BehaviorSummary.encode(message.behaviors[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified ListBehaviorsResponse message, length delimited. Does not implicitly {@link cormoran.fast_keymap.ListBehaviorsResponse.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.ListBehaviorsResponse
             * @static
             * @param {cormoran.fast_keymap.IListBehaviorsResponse} message ListBehaviorsResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ListBehaviorsResponse.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a ListBehaviorsResponse message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.ListBehaviorsResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.ListBehaviorsResponse} ListBehaviorsResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ListBehaviorsResponse.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.ListBehaviorsResponse();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            if (!(message.behaviors && message.behaviors.length))
                                message.behaviors = [];
                            message.behaviors.push($root.cormoran.fast_keymap.BehaviorSummary.decode(reader, reader.uint32(), undefined, long + 1));
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a ListBehaviorsResponse message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.ListBehaviorsResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.ListBehaviorsResponse} ListBehaviorsResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ListBehaviorsResponse.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a ListBehaviorsResponse message.
             * @function verify
             * @memberof cormoran.fast_keymap.ListBehaviorsResponse
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            ListBehaviorsResponse.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.behaviors != null && Object.hasOwnProperty.call(message, "behaviors")) {
                    if (!Array.isArray(message.behaviors))
                        return "behaviors: array expected";
                    for (let i = 0; i < message.behaviors.length; ++i) {
                        let error = $root.cormoran.fast_keymap.BehaviorSummary.verify(message.behaviors[i], long + 1);
                        if (error)
                            return "behaviors." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a ListBehaviorsResponse message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.ListBehaviorsResponse
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.ListBehaviorsResponse} ListBehaviorsResponse
             */
            ListBehaviorsResponse.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.ListBehaviorsResponse)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.ListBehaviorsResponse: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.ListBehaviorsResponse();
                if (object.behaviors) {
                    if (!Array.isArray(object.behaviors))
                        throw TypeError(".cormoran.fast_keymap.ListBehaviorsResponse.behaviors: array expected");
                    message.behaviors = [];
                    for (let i = 0; i < object.behaviors.length; ++i) {
                        if (!$util.isObject(object.behaviors[i]))
                            throw TypeError(".cormoran.fast_keymap.ListBehaviorsResponse.behaviors: object expected");
                        message.behaviors[i] = $root.cormoran.fast_keymap.BehaviorSummary.fromObject(object.behaviors[i], long + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a ListBehaviorsResponse message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.ListBehaviorsResponse
             * @static
             * @param {cormoran.fast_keymap.ListBehaviorsResponse} message ListBehaviorsResponse
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ListBehaviorsResponse.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.behaviors = [];
                if (message.behaviors && message.behaviors.length) {
                    object.behaviors = [];
                    for (let j = 0; j < message.behaviors.length; ++j)
                        object.behaviors[j] = $root.cormoran.fast_keymap.BehaviorSummary.toObject(message.behaviors[j], options, q + 1);
                }
                return object;
            };

            /**
             * Converts this ListBehaviorsResponse to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.ListBehaviorsResponse
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ListBehaviorsResponse.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for ListBehaviorsResponse
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.ListBehaviorsResponse
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            ListBehaviorsResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.ListBehaviorsResponse";
            };

            return ListBehaviorsResponse;
        })();

        fast_keymap.BehaviorSummary = (function() {

            /**
             * Properties of a BehaviorSummary.
             * @memberof cormoran.fast_keymap
             * @interface IBehaviorSummary
             * @property {number|null} [localId] BehaviorSummary localId
             * @property {number|null} [defFp] BehaviorSummary defFp
             * @property {cormoran.fast_keymap.IBehaviorDetails|null} [details] BehaviorSummary details
             */

            /**
             * Constructs a new BehaviorSummary.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a BehaviorSummary.
             * @implements IBehaviorSummary
             * @constructor
             * @param {cormoran.fast_keymap.IBehaviorSummary=} [properties] Properties to set
             */
            function BehaviorSummary(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * BehaviorSummary localId.
             * @member {number} localId
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @instance
             */
            BehaviorSummary.prototype.localId = 0;

            /**
             * BehaviorSummary defFp.
             * @member {number} defFp
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @instance
             */
            BehaviorSummary.prototype.defFp = 0;

            /**
             * BehaviorSummary details.
             * @member {cormoran.fast_keymap.IBehaviorDetails|null|undefined} details
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @instance
             */
            BehaviorSummary.prototype.details = null;

            /**
             * Creates a new BehaviorSummary instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @static
             * @param {cormoran.fast_keymap.IBehaviorSummary=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.BehaviorSummary} BehaviorSummary instance
             */
            BehaviorSummary.create = function create(properties) {
                return new BehaviorSummary(properties);
            };

            /**
             * Encodes the specified BehaviorSummary message. Does not implicitly {@link cormoran.fast_keymap.BehaviorSummary.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @static
             * @param {cormoran.fast_keymap.IBehaviorSummary} message BehaviorSummary message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorSummary.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.localId != null && Object.hasOwnProperty.call(message, "localId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.localId);
                if (message.defFp != null && Object.hasOwnProperty.call(message, "defFp"))
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.defFp);
                if (message.details != null && Object.hasOwnProperty.call(message, "details"))
                    $root.cormoran.fast_keymap.BehaviorDetails.encode(message.details, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified BehaviorSummary message, length delimited. Does not implicitly {@link cormoran.fast_keymap.BehaviorSummary.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @static
             * @param {cormoran.fast_keymap.IBehaviorSummary} message BehaviorSummary message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorSummary.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a BehaviorSummary message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.BehaviorSummary} BehaviorSummary
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorSummary.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.BehaviorSummary();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.localId = reader.uint32();
                            break;
                        }
                    case 2: {
                            message.defFp = reader.uint32();
                            break;
                        }
                    case 3: {
                            message.details = $root.cormoran.fast_keymap.BehaviorDetails.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a BehaviorSummary message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.BehaviorSummary} BehaviorSummary
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorSummary.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a BehaviorSummary message.
             * @function verify
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BehaviorSummary.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.localId != null && Object.hasOwnProperty.call(message, "localId"))
                    if (!$util.isInteger(message.localId))
                        return "localId: integer expected";
                if (message.defFp != null && Object.hasOwnProperty.call(message, "defFp"))
                    if (!$util.isInteger(message.defFp))
                        return "defFp: integer expected";
                if (message.details != null && Object.hasOwnProperty.call(message, "details")) {
                    let error = $root.cormoran.fast_keymap.BehaviorDetails.verify(message.details, long + 1);
                    if (error)
                        return "details." + error;
                }
                return null;
            };

            /**
             * Creates a BehaviorSummary message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.BehaviorSummary} BehaviorSummary
             */
            BehaviorSummary.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.BehaviorSummary)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.BehaviorSummary: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.BehaviorSummary();
                if (object.localId != null)
                    message.localId = object.localId >>> 0;
                if (object.defFp != null)
                    message.defFp = object.defFp >>> 0;
                if (object.details != null) {
                    if (!$util.isObject(object.details))
                        throw TypeError(".cormoran.fast_keymap.BehaviorSummary.details: object expected");
                    message.details = $root.cormoran.fast_keymap.BehaviorDetails.fromObject(object.details, long + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from a BehaviorSummary message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @static
             * @param {cormoran.fast_keymap.BehaviorSummary} message BehaviorSummary
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BehaviorSummary.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.localId = 0;
                    object.defFp = 0;
                    object.details = null;
                }
                if (message.localId != null && Object.hasOwnProperty.call(message, "localId"))
                    object.localId = message.localId;
                if (message.defFp != null && Object.hasOwnProperty.call(message, "defFp"))
                    object.defFp = message.defFp;
                if (message.details != null && Object.hasOwnProperty.call(message, "details"))
                    object.details = $root.cormoran.fast_keymap.BehaviorDetails.toObject(message.details, options, q + 1);
                return object;
            };

            /**
             * Converts this BehaviorSummary to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BehaviorSummary.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for BehaviorSummary
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.BehaviorSummary
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            BehaviorSummary.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.BehaviorSummary";
            };

            return BehaviorSummary;
        })();

        fast_keymap.BehaviorDetails = (function() {

            /**
             * Properties of a BehaviorDetails.
             * @memberof cormoran.fast_keymap
             * @interface IBehaviorDetails
             * @property {string|null} [displayName] BehaviorDetails displayName
             * @property {string|null} [alias] BehaviorDetails alias
             * @property {Array.<cormoran.fast_keymap.IBehaviorBindingParametersSet>|null} [metadata] BehaviorDetails metadata
             */

            /**
             * Constructs a new BehaviorDetails.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a BehaviorDetails.
             * @implements IBehaviorDetails
             * @constructor
             * @param {cormoran.fast_keymap.IBehaviorDetails=} [properties] Properties to set
             */
            function BehaviorDetails(properties) {
                this.metadata = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * BehaviorDetails displayName.
             * @member {string} displayName
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @instance
             */
            BehaviorDetails.prototype.displayName = "";

            /**
             * BehaviorDetails alias.
             * @member {string} alias
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @instance
             */
            BehaviorDetails.prototype.alias = "";

            /**
             * BehaviorDetails metadata.
             * @member {Array.<cormoran.fast_keymap.IBehaviorBindingParametersSet>} metadata
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @instance
             */
            BehaviorDetails.prototype.metadata = $util.emptyArray;

            /**
             * Creates a new BehaviorDetails instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @static
             * @param {cormoran.fast_keymap.IBehaviorDetails=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.BehaviorDetails} BehaviorDetails instance
             */
            BehaviorDetails.create = function create(properties) {
                return new BehaviorDetails(properties);
            };

            /**
             * Encodes the specified BehaviorDetails message. Does not implicitly {@link cormoran.fast_keymap.BehaviorDetails.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @static
             * @param {cormoran.fast_keymap.IBehaviorDetails} message BehaviorDetails message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorDetails.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.displayName != null && Object.hasOwnProperty.call(message, "displayName"))
                    writer.uint32(/* id 1, wireType 2 =*/10).string(message.displayName);
                if (message.alias != null && Object.hasOwnProperty.call(message, "alias"))
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.alias);
                if (message.metadata != null && message.metadata.length)
                    for (let i = 0; i < message.metadata.length; ++i)
                        $root.cormoran.fast_keymap.BehaviorBindingParametersSet.encode(message.metadata[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified BehaviorDetails message, length delimited. Does not implicitly {@link cormoran.fast_keymap.BehaviorDetails.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @static
             * @param {cormoran.fast_keymap.IBehaviorDetails} message BehaviorDetails message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorDetails.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a BehaviorDetails message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.BehaviorDetails} BehaviorDetails
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorDetails.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.BehaviorDetails();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.displayName = reader.string();
                            break;
                        }
                    case 2: {
                            message.alias = reader.string();
                            break;
                        }
                    case 3: {
                            if (!(message.metadata && message.metadata.length))
                                message.metadata = [];
                            message.metadata.push($root.cormoran.fast_keymap.BehaviorBindingParametersSet.decode(reader, reader.uint32(), undefined, long + 1));
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a BehaviorDetails message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.BehaviorDetails} BehaviorDetails
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorDetails.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a BehaviorDetails message.
             * @function verify
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BehaviorDetails.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.displayName != null && Object.hasOwnProperty.call(message, "displayName"))
                    if (!$util.isString(message.displayName))
                        return "displayName: string expected";
                if (message.alias != null && Object.hasOwnProperty.call(message, "alias"))
                    if (!$util.isString(message.alias))
                        return "alias: string expected";
                if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata")) {
                    if (!Array.isArray(message.metadata))
                        return "metadata: array expected";
                    for (let i = 0; i < message.metadata.length; ++i) {
                        let error = $root.cormoran.fast_keymap.BehaviorBindingParametersSet.verify(message.metadata[i], long + 1);
                        if (error)
                            return "metadata." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a BehaviorDetails message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.BehaviorDetails} BehaviorDetails
             */
            BehaviorDetails.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.BehaviorDetails)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.BehaviorDetails: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.BehaviorDetails();
                if (object.displayName != null)
                    message.displayName = String(object.displayName);
                if (object.alias != null)
                    message.alias = String(object.alias);
                if (object.metadata) {
                    if (!Array.isArray(object.metadata))
                        throw TypeError(".cormoran.fast_keymap.BehaviorDetails.metadata: array expected");
                    message.metadata = [];
                    for (let i = 0; i < object.metadata.length; ++i) {
                        if (!$util.isObject(object.metadata[i]))
                            throw TypeError(".cormoran.fast_keymap.BehaviorDetails.metadata: object expected");
                        message.metadata[i] = $root.cormoran.fast_keymap.BehaviorBindingParametersSet.fromObject(object.metadata[i], long + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a BehaviorDetails message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @static
             * @param {cormoran.fast_keymap.BehaviorDetails} message BehaviorDetails
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BehaviorDetails.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.metadata = [];
                if (options.defaults) {
                    object.displayName = "";
                    object.alias = "";
                }
                if (message.displayName != null && Object.hasOwnProperty.call(message, "displayName"))
                    object.displayName = message.displayName;
                if (message.alias != null && Object.hasOwnProperty.call(message, "alias"))
                    object.alias = message.alias;
                if (message.metadata && message.metadata.length) {
                    object.metadata = [];
                    for (let j = 0; j < message.metadata.length; ++j)
                        object.metadata[j] = $root.cormoran.fast_keymap.BehaviorBindingParametersSet.toObject(message.metadata[j], options, q + 1);
                }
                return object;
            };

            /**
             * Converts this BehaviorDetails to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BehaviorDetails.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for BehaviorDetails
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.BehaviorDetails
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            BehaviorDetails.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.BehaviorDetails";
            };

            return BehaviorDetails;
        })();

        fast_keymap.GetBehaviorsRequest = (function() {

            /**
             * Properties of a GetBehaviorsRequest.
             * @memberof cormoran.fast_keymap
             * @interface IGetBehaviorsRequest
             * @property {Array.<number>|null} [behaviorIds] GetBehaviorsRequest behaviorIds
             * @property {boolean|null} [includeAlias] GetBehaviorsRequest includeAlias
             * @property {boolean|null} [excludeDisplayName] GetBehaviorsRequest excludeDisplayName
             */

            /**
             * Constructs a new GetBehaviorsRequest.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a GetBehaviorsRequest.
             * @implements IGetBehaviorsRequest
             * @constructor
             * @param {cormoran.fast_keymap.IGetBehaviorsRequest=} [properties] Properties to set
             */
            function GetBehaviorsRequest(properties) {
                this.behaviorIds = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * GetBehaviorsRequest behaviorIds.
             * @member {Array.<number>} behaviorIds
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @instance
             */
            GetBehaviorsRequest.prototype.behaviorIds = $util.emptyArray;

            /**
             * GetBehaviorsRequest includeAlias.
             * @member {boolean} includeAlias
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @instance
             */
            GetBehaviorsRequest.prototype.includeAlias = false;

            /**
             * GetBehaviorsRequest excludeDisplayName.
             * @member {boolean} excludeDisplayName
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @instance
             */
            GetBehaviorsRequest.prototype.excludeDisplayName = false;

            /**
             * Creates a new GetBehaviorsRequest instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @static
             * @param {cormoran.fast_keymap.IGetBehaviorsRequest=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.GetBehaviorsRequest} GetBehaviorsRequest instance
             */
            GetBehaviorsRequest.create = function create(properties) {
                return new GetBehaviorsRequest(properties);
            };

            /**
             * Encodes the specified GetBehaviorsRequest message. Does not implicitly {@link cormoran.fast_keymap.GetBehaviorsRequest.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @static
             * @param {cormoran.fast_keymap.IGetBehaviorsRequest} message GetBehaviorsRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetBehaviorsRequest.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.behaviorIds != null && message.behaviorIds.length) {
                    writer.uint32(/* id 1, wireType 2 =*/10).fork();
                    for (let i = 0; i < message.behaviorIds.length; ++i)
                        writer.uint32(message.behaviorIds[i]);
                    writer.ldelim();
                }
                if (message.includeAlias != null && Object.hasOwnProperty.call(message, "includeAlias"))
                    writer.uint32(/* id 2, wireType 0 =*/16).bool(message.includeAlias);
                if (message.excludeDisplayName != null && Object.hasOwnProperty.call(message, "excludeDisplayName"))
                    writer.uint32(/* id 3, wireType 0 =*/24).bool(message.excludeDisplayName);
                return writer;
            };

            /**
             * Encodes the specified GetBehaviorsRequest message, length delimited. Does not implicitly {@link cormoran.fast_keymap.GetBehaviorsRequest.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @static
             * @param {cormoran.fast_keymap.IGetBehaviorsRequest} message GetBehaviorsRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetBehaviorsRequest.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a GetBehaviorsRequest message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.GetBehaviorsRequest} GetBehaviorsRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetBehaviorsRequest.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.GetBehaviorsRequest();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            if (!(message.behaviorIds && message.behaviorIds.length))
                                message.behaviorIds = [];
                            if ((tag & 7) === 2) {
                                let end2 = reader.uint32() + reader.pos;
                                if (end2 > reader.len)
                                    throw RangeError("index out of range");
                                reader.len = end2;
                                while (reader.pos < end2)
                                    message.behaviorIds.push(reader.uint32());
                                if (reader.pos !== end2)
                                    throw RangeError("index out of range");
                                reader.len = end;
                            } else
                                message.behaviorIds.push(reader.uint32());
                            break;
                        }
                    case 2: {
                            message.includeAlias = reader.bool();
                            break;
                        }
                    case 3: {
                            message.excludeDisplayName = reader.bool();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a GetBehaviorsRequest message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.GetBehaviorsRequest} GetBehaviorsRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetBehaviorsRequest.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a GetBehaviorsRequest message.
             * @function verify
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            GetBehaviorsRequest.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.behaviorIds != null && Object.hasOwnProperty.call(message, "behaviorIds")) {
                    if (!Array.isArray(message.behaviorIds))
                        return "behaviorIds: array expected";
                    for (let i = 0; i < message.behaviorIds.length; ++i)
                        if (!$util.isInteger(message.behaviorIds[i]))
                            return "behaviorIds: integer[] expected";
                }
                if (message.includeAlias != null && Object.hasOwnProperty.call(message, "includeAlias"))
                    if (typeof message.includeAlias !== "boolean")
                        return "includeAlias: boolean expected";
                if (message.excludeDisplayName != null && Object.hasOwnProperty.call(message, "excludeDisplayName"))
                    if (typeof message.excludeDisplayName !== "boolean")
                        return "excludeDisplayName: boolean expected";
                return null;
            };

            /**
             * Creates a GetBehaviorsRequest message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.GetBehaviorsRequest} GetBehaviorsRequest
             */
            GetBehaviorsRequest.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.GetBehaviorsRequest)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.GetBehaviorsRequest: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.GetBehaviorsRequest();
                if (object.behaviorIds) {
                    if (!Array.isArray(object.behaviorIds))
                        throw TypeError(".cormoran.fast_keymap.GetBehaviorsRequest.behaviorIds: array expected");
                    message.behaviorIds = [];
                    for (let i = 0; i < object.behaviorIds.length; ++i)
                        message.behaviorIds[i] = object.behaviorIds[i] >>> 0;
                }
                if (object.includeAlias != null)
                    message.includeAlias = Boolean(object.includeAlias);
                if (object.excludeDisplayName != null)
                    message.excludeDisplayName = Boolean(object.excludeDisplayName);
                return message;
            };

            /**
             * Creates a plain object from a GetBehaviorsRequest message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @static
             * @param {cormoran.fast_keymap.GetBehaviorsRequest} message GetBehaviorsRequest
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            GetBehaviorsRequest.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.behaviorIds = [];
                if (options.defaults) {
                    object.includeAlias = false;
                    object.excludeDisplayName = false;
                }
                if (message.behaviorIds && message.behaviorIds.length) {
                    object.behaviorIds = [];
                    for (let j = 0; j < message.behaviorIds.length; ++j)
                        object.behaviorIds[j] = message.behaviorIds[j];
                }
                if (message.includeAlias != null && Object.hasOwnProperty.call(message, "includeAlias"))
                    object.includeAlias = message.includeAlias;
                if (message.excludeDisplayName != null && Object.hasOwnProperty.call(message, "excludeDisplayName"))
                    object.excludeDisplayName = message.excludeDisplayName;
                return object;
            };

            /**
             * Converts this GetBehaviorsRequest to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            GetBehaviorsRequest.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for GetBehaviorsRequest
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.GetBehaviorsRequest
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            GetBehaviorsRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.GetBehaviorsRequest";
            };

            return GetBehaviorsRequest;
        })();

        fast_keymap.GetBehaviorsResponse = (function() {

            /**
             * Properties of a GetBehaviorsResponse.
             * @memberof cormoran.fast_keymap
             * @interface IGetBehaviorsResponse
             * @property {Array.<cormoran.fast_keymap.IBehaviorEntry>|null} [behaviors] GetBehaviorsResponse behaviors
             */

            /**
             * Constructs a new GetBehaviorsResponse.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a GetBehaviorsResponse.
             * @implements IGetBehaviorsResponse
             * @constructor
             * @param {cormoran.fast_keymap.IGetBehaviorsResponse=} [properties] Properties to set
             */
            function GetBehaviorsResponse(properties) {
                this.behaviors = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * GetBehaviorsResponse behaviors.
             * @member {Array.<cormoran.fast_keymap.IBehaviorEntry>} behaviors
             * @memberof cormoran.fast_keymap.GetBehaviorsResponse
             * @instance
             */
            GetBehaviorsResponse.prototype.behaviors = $util.emptyArray;

            /**
             * Creates a new GetBehaviorsResponse instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.GetBehaviorsResponse
             * @static
             * @param {cormoran.fast_keymap.IGetBehaviorsResponse=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.GetBehaviorsResponse} GetBehaviorsResponse instance
             */
            GetBehaviorsResponse.create = function create(properties) {
                return new GetBehaviorsResponse(properties);
            };

            /**
             * Encodes the specified GetBehaviorsResponse message. Does not implicitly {@link cormoran.fast_keymap.GetBehaviorsResponse.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.GetBehaviorsResponse
             * @static
             * @param {cormoran.fast_keymap.IGetBehaviorsResponse} message GetBehaviorsResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetBehaviorsResponse.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.behaviors != null && message.behaviors.length)
                    for (let i = 0; i < message.behaviors.length; ++i)
                        $root.cormoran.fast_keymap.BehaviorEntry.encode(message.behaviors[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified GetBehaviorsResponse message, length delimited. Does not implicitly {@link cormoran.fast_keymap.GetBehaviorsResponse.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.GetBehaviorsResponse
             * @static
             * @param {cormoran.fast_keymap.IGetBehaviorsResponse} message GetBehaviorsResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetBehaviorsResponse.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a GetBehaviorsResponse message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.GetBehaviorsResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.GetBehaviorsResponse} GetBehaviorsResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetBehaviorsResponse.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.GetBehaviorsResponse();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            if (!(message.behaviors && message.behaviors.length))
                                message.behaviors = [];
                            message.behaviors.push($root.cormoran.fast_keymap.BehaviorEntry.decode(reader, reader.uint32(), undefined, long + 1));
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a GetBehaviorsResponse message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.GetBehaviorsResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.GetBehaviorsResponse} GetBehaviorsResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetBehaviorsResponse.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a GetBehaviorsResponse message.
             * @function verify
             * @memberof cormoran.fast_keymap.GetBehaviorsResponse
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            GetBehaviorsResponse.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.behaviors != null && Object.hasOwnProperty.call(message, "behaviors")) {
                    if (!Array.isArray(message.behaviors))
                        return "behaviors: array expected";
                    for (let i = 0; i < message.behaviors.length; ++i) {
                        let error = $root.cormoran.fast_keymap.BehaviorEntry.verify(message.behaviors[i], long + 1);
                        if (error)
                            return "behaviors." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a GetBehaviorsResponse message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.GetBehaviorsResponse
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.GetBehaviorsResponse} GetBehaviorsResponse
             */
            GetBehaviorsResponse.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.GetBehaviorsResponse)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.GetBehaviorsResponse: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.GetBehaviorsResponse();
                if (object.behaviors) {
                    if (!Array.isArray(object.behaviors))
                        throw TypeError(".cormoran.fast_keymap.GetBehaviorsResponse.behaviors: array expected");
                    message.behaviors = [];
                    for (let i = 0; i < object.behaviors.length; ++i) {
                        if (!$util.isObject(object.behaviors[i]))
                            throw TypeError(".cormoran.fast_keymap.GetBehaviorsResponse.behaviors: object expected");
                        message.behaviors[i] = $root.cormoran.fast_keymap.BehaviorEntry.fromObject(object.behaviors[i], long + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a GetBehaviorsResponse message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.GetBehaviorsResponse
             * @static
             * @param {cormoran.fast_keymap.GetBehaviorsResponse} message GetBehaviorsResponse
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            GetBehaviorsResponse.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.behaviors = [];
                if (message.behaviors && message.behaviors.length) {
                    object.behaviors = [];
                    for (let j = 0; j < message.behaviors.length; ++j)
                        object.behaviors[j] = $root.cormoran.fast_keymap.BehaviorEntry.toObject(message.behaviors[j], options, q + 1);
                }
                return object;
            };

            /**
             * Converts this GetBehaviorsResponse to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.GetBehaviorsResponse
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            GetBehaviorsResponse.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for GetBehaviorsResponse
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.GetBehaviorsResponse
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            GetBehaviorsResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.GetBehaviorsResponse";
            };

            return GetBehaviorsResponse;
        })();

        fast_keymap.BehaviorEntry = (function() {

            /**
             * Properties of a BehaviorEntry.
             * @memberof cormoran.fast_keymap
             * @interface IBehaviorEntry
             * @property {number|null} [id] BehaviorEntry id
             * @property {cormoran.fast_keymap.IBehaviorDetails|null} [details] BehaviorEntry details
             */

            /**
             * Constructs a new BehaviorEntry.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a BehaviorEntry.
             * @implements IBehaviorEntry
             * @constructor
             * @param {cormoran.fast_keymap.IBehaviorEntry=} [properties] Properties to set
             */
            function BehaviorEntry(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * BehaviorEntry id.
             * @member {number} id
             * @memberof cormoran.fast_keymap.BehaviorEntry
             * @instance
             */
            BehaviorEntry.prototype.id = 0;

            /**
             * BehaviorEntry details.
             * @member {cormoran.fast_keymap.IBehaviorDetails|null|undefined} details
             * @memberof cormoran.fast_keymap.BehaviorEntry
             * @instance
             */
            BehaviorEntry.prototype.details = null;

            /**
             * Creates a new BehaviorEntry instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.BehaviorEntry
             * @static
             * @param {cormoran.fast_keymap.IBehaviorEntry=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.BehaviorEntry} BehaviorEntry instance
             */
            BehaviorEntry.create = function create(properties) {
                return new BehaviorEntry(properties);
            };

            /**
             * Encodes the specified BehaviorEntry message. Does not implicitly {@link cormoran.fast_keymap.BehaviorEntry.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.BehaviorEntry
             * @static
             * @param {cormoran.fast_keymap.IBehaviorEntry} message BehaviorEntry message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorEntry.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.id);
                if (message.details != null && Object.hasOwnProperty.call(message, "details"))
                    $root.cormoran.fast_keymap.BehaviorDetails.encode(message.details, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified BehaviorEntry message, length delimited. Does not implicitly {@link cormoran.fast_keymap.BehaviorEntry.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorEntry
             * @static
             * @param {cormoran.fast_keymap.IBehaviorEntry} message BehaviorEntry message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorEntry.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a BehaviorEntry message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.BehaviorEntry
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.BehaviorEntry} BehaviorEntry
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorEntry.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.BehaviorEntry();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.id = reader.uint32();
                            break;
                        }
                    case 2: {
                            message.details = $root.cormoran.fast_keymap.BehaviorDetails.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a BehaviorEntry message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorEntry
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.BehaviorEntry} BehaviorEntry
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorEntry.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a BehaviorEntry message.
             * @function verify
             * @memberof cormoran.fast_keymap.BehaviorEntry
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BehaviorEntry.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    if (!$util.isInteger(message.id))
                        return "id: integer expected";
                if (message.details != null && Object.hasOwnProperty.call(message, "details")) {
                    let error = $root.cormoran.fast_keymap.BehaviorDetails.verify(message.details, long + 1);
                    if (error)
                        return "details." + error;
                }
                return null;
            };

            /**
             * Creates a BehaviorEntry message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.BehaviorEntry
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.BehaviorEntry} BehaviorEntry
             */
            BehaviorEntry.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.BehaviorEntry)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.BehaviorEntry: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.BehaviorEntry();
                if (object.id != null)
                    message.id = object.id >>> 0;
                if (object.details != null) {
                    if (!$util.isObject(object.details))
                        throw TypeError(".cormoran.fast_keymap.BehaviorEntry.details: object expected");
                    message.details = $root.cormoran.fast_keymap.BehaviorDetails.fromObject(object.details, long + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from a BehaviorEntry message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.BehaviorEntry
             * @static
             * @param {cormoran.fast_keymap.BehaviorEntry} message BehaviorEntry
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BehaviorEntry.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.id = 0;
                    object.details = null;
                }
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    object.id = message.id;
                if (message.details != null && Object.hasOwnProperty.call(message, "details"))
                    object.details = $root.cormoran.fast_keymap.BehaviorDetails.toObject(message.details, options, q + 1);
                return object;
            };

            /**
             * Converts this BehaviorEntry to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.BehaviorEntry
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BehaviorEntry.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for BehaviorEntry
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.BehaviorEntry
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            BehaviorEntry.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.BehaviorEntry";
            };

            return BehaviorEntry;
        })();

        fast_keymap.BehaviorBindingParametersSet = (function() {

            /**
             * Properties of a BehaviorBindingParametersSet.
             * @memberof cormoran.fast_keymap
             * @interface IBehaviorBindingParametersSet
             * @property {Array.<cormoran.fast_keymap.IBehaviorParameterValueDescription>|null} [param1] BehaviorBindingParametersSet param1
             * @property {Array.<cormoran.fast_keymap.IBehaviorParameterValueDescription>|null} [param2] BehaviorBindingParametersSet param2
             */

            /**
             * Constructs a new BehaviorBindingParametersSet.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a BehaviorBindingParametersSet.
             * @implements IBehaviorBindingParametersSet
             * @constructor
             * @param {cormoran.fast_keymap.IBehaviorBindingParametersSet=} [properties] Properties to set
             */
            function BehaviorBindingParametersSet(properties) {
                this.param1 = [];
                this.param2 = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * BehaviorBindingParametersSet param1.
             * @member {Array.<cormoran.fast_keymap.IBehaviorParameterValueDescription>} param1
             * @memberof cormoran.fast_keymap.BehaviorBindingParametersSet
             * @instance
             */
            BehaviorBindingParametersSet.prototype.param1 = $util.emptyArray;

            /**
             * BehaviorBindingParametersSet param2.
             * @member {Array.<cormoran.fast_keymap.IBehaviorParameterValueDescription>} param2
             * @memberof cormoran.fast_keymap.BehaviorBindingParametersSet
             * @instance
             */
            BehaviorBindingParametersSet.prototype.param2 = $util.emptyArray;

            /**
             * Creates a new BehaviorBindingParametersSet instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.BehaviorBindingParametersSet
             * @static
             * @param {cormoran.fast_keymap.IBehaviorBindingParametersSet=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.BehaviorBindingParametersSet} BehaviorBindingParametersSet instance
             */
            BehaviorBindingParametersSet.create = function create(properties) {
                return new BehaviorBindingParametersSet(properties);
            };

            /**
             * Encodes the specified BehaviorBindingParametersSet message. Does not implicitly {@link cormoran.fast_keymap.BehaviorBindingParametersSet.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.BehaviorBindingParametersSet
             * @static
             * @param {cormoran.fast_keymap.IBehaviorBindingParametersSet} message BehaviorBindingParametersSet message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorBindingParametersSet.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.param1 != null && message.param1.length)
                    for (let i = 0; i < message.param1.length; ++i)
                        $root.cormoran.fast_keymap.BehaviorParameterValueDescription.encode(message.param1[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
                if (message.param2 != null && message.param2.length)
                    for (let i = 0; i < message.param2.length; ++i)
                        $root.cormoran.fast_keymap.BehaviorParameterValueDescription.encode(message.param2[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified BehaviorBindingParametersSet message, length delimited. Does not implicitly {@link cormoran.fast_keymap.BehaviorBindingParametersSet.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorBindingParametersSet
             * @static
             * @param {cormoran.fast_keymap.IBehaviorBindingParametersSet} message BehaviorBindingParametersSet message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorBindingParametersSet.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a BehaviorBindingParametersSet message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.BehaviorBindingParametersSet
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.BehaviorBindingParametersSet} BehaviorBindingParametersSet
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorBindingParametersSet.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.BehaviorBindingParametersSet();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            if (!(message.param1 && message.param1.length))
                                message.param1 = [];
                            message.param1.push($root.cormoran.fast_keymap.BehaviorParameterValueDescription.decode(reader, reader.uint32(), undefined, long + 1));
                            break;
                        }
                    case 2: {
                            if (!(message.param2 && message.param2.length))
                                message.param2 = [];
                            message.param2.push($root.cormoran.fast_keymap.BehaviorParameterValueDescription.decode(reader, reader.uint32(), undefined, long + 1));
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a BehaviorBindingParametersSet message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorBindingParametersSet
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.BehaviorBindingParametersSet} BehaviorBindingParametersSet
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorBindingParametersSet.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a BehaviorBindingParametersSet message.
             * @function verify
             * @memberof cormoran.fast_keymap.BehaviorBindingParametersSet
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BehaviorBindingParametersSet.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.param1 != null && Object.hasOwnProperty.call(message, "param1")) {
                    if (!Array.isArray(message.param1))
                        return "param1: array expected";
                    for (let i = 0; i < message.param1.length; ++i) {
                        let error = $root.cormoran.fast_keymap.BehaviorParameterValueDescription.verify(message.param1[i], long + 1);
                        if (error)
                            return "param1." + error;
                    }
                }
                if (message.param2 != null && Object.hasOwnProperty.call(message, "param2")) {
                    if (!Array.isArray(message.param2))
                        return "param2: array expected";
                    for (let i = 0; i < message.param2.length; ++i) {
                        let error = $root.cormoran.fast_keymap.BehaviorParameterValueDescription.verify(message.param2[i], long + 1);
                        if (error)
                            return "param2." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a BehaviorBindingParametersSet message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.BehaviorBindingParametersSet
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.BehaviorBindingParametersSet} BehaviorBindingParametersSet
             */
            BehaviorBindingParametersSet.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.BehaviorBindingParametersSet)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.BehaviorBindingParametersSet: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.BehaviorBindingParametersSet();
                if (object.param1) {
                    if (!Array.isArray(object.param1))
                        throw TypeError(".cormoran.fast_keymap.BehaviorBindingParametersSet.param1: array expected");
                    message.param1 = [];
                    for (let i = 0; i < object.param1.length; ++i) {
                        if (!$util.isObject(object.param1[i]))
                            throw TypeError(".cormoran.fast_keymap.BehaviorBindingParametersSet.param1: object expected");
                        message.param1[i] = $root.cormoran.fast_keymap.BehaviorParameterValueDescription.fromObject(object.param1[i], long + 1);
                    }
                }
                if (object.param2) {
                    if (!Array.isArray(object.param2))
                        throw TypeError(".cormoran.fast_keymap.BehaviorBindingParametersSet.param2: array expected");
                    message.param2 = [];
                    for (let i = 0; i < object.param2.length; ++i) {
                        if (!$util.isObject(object.param2[i]))
                            throw TypeError(".cormoran.fast_keymap.BehaviorBindingParametersSet.param2: object expected");
                        message.param2[i] = $root.cormoran.fast_keymap.BehaviorParameterValueDescription.fromObject(object.param2[i], long + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a BehaviorBindingParametersSet message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.BehaviorBindingParametersSet
             * @static
             * @param {cormoran.fast_keymap.BehaviorBindingParametersSet} message BehaviorBindingParametersSet
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BehaviorBindingParametersSet.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults) {
                    object.param1 = [];
                    object.param2 = [];
                }
                if (message.param1 && message.param1.length) {
                    object.param1 = [];
                    for (let j = 0; j < message.param1.length; ++j)
                        object.param1[j] = $root.cormoran.fast_keymap.BehaviorParameterValueDescription.toObject(message.param1[j], options, q + 1);
                }
                if (message.param2 && message.param2.length) {
                    object.param2 = [];
                    for (let j = 0; j < message.param2.length; ++j)
                        object.param2[j] = $root.cormoran.fast_keymap.BehaviorParameterValueDescription.toObject(message.param2[j], options, q + 1);
                }
                return object;
            };

            /**
             * Converts this BehaviorBindingParametersSet to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.BehaviorBindingParametersSet
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BehaviorBindingParametersSet.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for BehaviorBindingParametersSet
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.BehaviorBindingParametersSet
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            BehaviorBindingParametersSet.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.BehaviorBindingParametersSet";
            };

            return BehaviorBindingParametersSet;
        })();

        fast_keymap.BehaviorParameterValueDescriptionRange = (function() {

            /**
             * Properties of a BehaviorParameterValueDescriptionRange.
             * @memberof cormoran.fast_keymap
             * @interface IBehaviorParameterValueDescriptionRange
             * @property {number|null} [min] BehaviorParameterValueDescriptionRange min
             * @property {number|null} [max] BehaviorParameterValueDescriptionRange max
             */

            /**
             * Constructs a new BehaviorParameterValueDescriptionRange.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a BehaviorParameterValueDescriptionRange.
             * @implements IBehaviorParameterValueDescriptionRange
             * @constructor
             * @param {cormoran.fast_keymap.IBehaviorParameterValueDescriptionRange=} [properties] Properties to set
             */
            function BehaviorParameterValueDescriptionRange(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * BehaviorParameterValueDescriptionRange min.
             * @member {number} min
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescriptionRange
             * @instance
             */
            BehaviorParameterValueDescriptionRange.prototype.min = 0;

            /**
             * BehaviorParameterValueDescriptionRange max.
             * @member {number} max
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescriptionRange
             * @instance
             */
            BehaviorParameterValueDescriptionRange.prototype.max = 0;

            /**
             * Creates a new BehaviorParameterValueDescriptionRange instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescriptionRange
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterValueDescriptionRange=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.BehaviorParameterValueDescriptionRange} BehaviorParameterValueDescriptionRange instance
             */
            BehaviorParameterValueDescriptionRange.create = function create(properties) {
                return new BehaviorParameterValueDescriptionRange(properties);
            };

            /**
             * Encodes the specified BehaviorParameterValueDescriptionRange message. Does not implicitly {@link cormoran.fast_keymap.BehaviorParameterValueDescriptionRange.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescriptionRange
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterValueDescriptionRange} message BehaviorParameterValueDescriptionRange message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorParameterValueDescriptionRange.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.min != null && Object.hasOwnProperty.call(message, "min"))
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.min);
                if (message.max != null && Object.hasOwnProperty.call(message, "max"))
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.max);
                return writer;
            };

            /**
             * Encodes the specified BehaviorParameterValueDescriptionRange message, length delimited. Does not implicitly {@link cormoran.fast_keymap.BehaviorParameterValueDescriptionRange.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescriptionRange
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterValueDescriptionRange} message BehaviorParameterValueDescriptionRange message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorParameterValueDescriptionRange.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a BehaviorParameterValueDescriptionRange message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescriptionRange
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.BehaviorParameterValueDescriptionRange} BehaviorParameterValueDescriptionRange
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorParameterValueDescriptionRange.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.BehaviorParameterValueDescriptionRange();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.min = reader.int32();
                            break;
                        }
                    case 2: {
                            message.max = reader.int32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a BehaviorParameterValueDescriptionRange message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescriptionRange
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.BehaviorParameterValueDescriptionRange} BehaviorParameterValueDescriptionRange
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorParameterValueDescriptionRange.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a BehaviorParameterValueDescriptionRange message.
             * @function verify
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescriptionRange
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BehaviorParameterValueDescriptionRange.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.min != null && Object.hasOwnProperty.call(message, "min"))
                    if (!$util.isInteger(message.min))
                        return "min: integer expected";
                if (message.max != null && Object.hasOwnProperty.call(message, "max"))
                    if (!$util.isInteger(message.max))
                        return "max: integer expected";
                return null;
            };

            /**
             * Creates a BehaviorParameterValueDescriptionRange message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescriptionRange
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.BehaviorParameterValueDescriptionRange} BehaviorParameterValueDescriptionRange
             */
            BehaviorParameterValueDescriptionRange.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.BehaviorParameterValueDescriptionRange)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.BehaviorParameterValueDescriptionRange: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.BehaviorParameterValueDescriptionRange();
                if (object.min != null)
                    message.min = object.min | 0;
                if (object.max != null)
                    message.max = object.max | 0;
                return message;
            };

            /**
             * Creates a plain object from a BehaviorParameterValueDescriptionRange message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescriptionRange
             * @static
             * @param {cormoran.fast_keymap.BehaviorParameterValueDescriptionRange} message BehaviorParameterValueDescriptionRange
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BehaviorParameterValueDescriptionRange.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.min = 0;
                    object.max = 0;
                }
                if (message.min != null && Object.hasOwnProperty.call(message, "min"))
                    object.min = message.min;
                if (message.max != null && Object.hasOwnProperty.call(message, "max"))
                    object.max = message.max;
                return object;
            };

            /**
             * Converts this BehaviorParameterValueDescriptionRange to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescriptionRange
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BehaviorParameterValueDescriptionRange.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for BehaviorParameterValueDescriptionRange
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescriptionRange
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            BehaviorParameterValueDescriptionRange.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.BehaviorParameterValueDescriptionRange";
            };

            return BehaviorParameterValueDescriptionRange;
        })();

        fast_keymap.BehaviorParameterNil = (function() {

            /**
             * Properties of a BehaviorParameterNil.
             * @memberof cormoran.fast_keymap
             * @interface IBehaviorParameterNil
             */

            /**
             * Constructs a new BehaviorParameterNil.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a BehaviorParameterNil.
             * @implements IBehaviorParameterNil
             * @constructor
             * @param {cormoran.fast_keymap.IBehaviorParameterNil=} [properties] Properties to set
             */
            function BehaviorParameterNil(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Creates a new BehaviorParameterNil instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.BehaviorParameterNil
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterNil=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.BehaviorParameterNil} BehaviorParameterNil instance
             */
            BehaviorParameterNil.create = function create(properties) {
                return new BehaviorParameterNil(properties);
            };

            /**
             * Encodes the specified BehaviorParameterNil message. Does not implicitly {@link cormoran.fast_keymap.BehaviorParameterNil.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.BehaviorParameterNil
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterNil} message BehaviorParameterNil message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorParameterNil.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                return writer;
            };

            /**
             * Encodes the specified BehaviorParameterNil message, length delimited. Does not implicitly {@link cormoran.fast_keymap.BehaviorParameterNil.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorParameterNil
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterNil} message BehaviorParameterNil message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorParameterNil.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a BehaviorParameterNil message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.BehaviorParameterNil
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.BehaviorParameterNil} BehaviorParameterNil
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorParameterNil.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.BehaviorParameterNil();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a BehaviorParameterNil message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorParameterNil
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.BehaviorParameterNil} BehaviorParameterNil
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorParameterNil.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a BehaviorParameterNil message.
             * @function verify
             * @memberof cormoran.fast_keymap.BehaviorParameterNil
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BehaviorParameterNil.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                return null;
            };

            /**
             * Creates a BehaviorParameterNil message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.BehaviorParameterNil
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.BehaviorParameterNil} BehaviorParameterNil
             */
            BehaviorParameterNil.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.BehaviorParameterNil)
                    return object;
                return new $root.cormoran.fast_keymap.BehaviorParameterNil();
            };

            /**
             * Creates a plain object from a BehaviorParameterNil message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.BehaviorParameterNil
             * @static
             * @param {cormoran.fast_keymap.BehaviorParameterNil} message BehaviorParameterNil
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BehaviorParameterNil.toObject = function toObject() {
                return {};
            };

            /**
             * Converts this BehaviorParameterNil to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.BehaviorParameterNil
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BehaviorParameterNil.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for BehaviorParameterNil
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.BehaviorParameterNil
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            BehaviorParameterNil.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.BehaviorParameterNil";
            };

            return BehaviorParameterNil;
        })();

        fast_keymap.BehaviorParameterLayerId = (function() {

            /**
             * Properties of a BehaviorParameterLayerId.
             * @memberof cormoran.fast_keymap
             * @interface IBehaviorParameterLayerId
             */

            /**
             * Constructs a new BehaviorParameterLayerId.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a BehaviorParameterLayerId.
             * @implements IBehaviorParameterLayerId
             * @constructor
             * @param {cormoran.fast_keymap.IBehaviorParameterLayerId=} [properties] Properties to set
             */
            function BehaviorParameterLayerId(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Creates a new BehaviorParameterLayerId instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.BehaviorParameterLayerId
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterLayerId=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.BehaviorParameterLayerId} BehaviorParameterLayerId instance
             */
            BehaviorParameterLayerId.create = function create(properties) {
                return new BehaviorParameterLayerId(properties);
            };

            /**
             * Encodes the specified BehaviorParameterLayerId message. Does not implicitly {@link cormoran.fast_keymap.BehaviorParameterLayerId.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.BehaviorParameterLayerId
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterLayerId} message BehaviorParameterLayerId message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorParameterLayerId.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                return writer;
            };

            /**
             * Encodes the specified BehaviorParameterLayerId message, length delimited. Does not implicitly {@link cormoran.fast_keymap.BehaviorParameterLayerId.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorParameterLayerId
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterLayerId} message BehaviorParameterLayerId message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorParameterLayerId.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a BehaviorParameterLayerId message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.BehaviorParameterLayerId
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.BehaviorParameterLayerId} BehaviorParameterLayerId
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorParameterLayerId.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.BehaviorParameterLayerId();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a BehaviorParameterLayerId message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorParameterLayerId
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.BehaviorParameterLayerId} BehaviorParameterLayerId
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorParameterLayerId.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a BehaviorParameterLayerId message.
             * @function verify
             * @memberof cormoran.fast_keymap.BehaviorParameterLayerId
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BehaviorParameterLayerId.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                return null;
            };

            /**
             * Creates a BehaviorParameterLayerId message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.BehaviorParameterLayerId
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.BehaviorParameterLayerId} BehaviorParameterLayerId
             */
            BehaviorParameterLayerId.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.BehaviorParameterLayerId)
                    return object;
                return new $root.cormoran.fast_keymap.BehaviorParameterLayerId();
            };

            /**
             * Creates a plain object from a BehaviorParameterLayerId message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.BehaviorParameterLayerId
             * @static
             * @param {cormoran.fast_keymap.BehaviorParameterLayerId} message BehaviorParameterLayerId
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BehaviorParameterLayerId.toObject = function toObject() {
                return {};
            };

            /**
             * Converts this BehaviorParameterLayerId to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.BehaviorParameterLayerId
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BehaviorParameterLayerId.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for BehaviorParameterLayerId
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.BehaviorParameterLayerId
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            BehaviorParameterLayerId.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.BehaviorParameterLayerId";
            };

            return BehaviorParameterLayerId;
        })();

        fast_keymap.BehaviorParameterHidUsage = (function() {

            /**
             * Properties of a BehaviorParameterHidUsage.
             * @memberof cormoran.fast_keymap
             * @interface IBehaviorParameterHidUsage
             * @property {number|null} [keyboardMax] BehaviorParameterHidUsage keyboardMax
             * @property {number|null} [consumerMax] BehaviorParameterHidUsage consumerMax
             */

            /**
             * Constructs a new BehaviorParameterHidUsage.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a BehaviorParameterHidUsage.
             * @implements IBehaviorParameterHidUsage
             * @constructor
             * @param {cormoran.fast_keymap.IBehaviorParameterHidUsage=} [properties] Properties to set
             */
            function BehaviorParameterHidUsage(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * BehaviorParameterHidUsage keyboardMax.
             * @member {number} keyboardMax
             * @memberof cormoran.fast_keymap.BehaviorParameterHidUsage
             * @instance
             */
            BehaviorParameterHidUsage.prototype.keyboardMax = 0;

            /**
             * BehaviorParameterHidUsage consumerMax.
             * @member {number} consumerMax
             * @memberof cormoran.fast_keymap.BehaviorParameterHidUsage
             * @instance
             */
            BehaviorParameterHidUsage.prototype.consumerMax = 0;

            /**
             * Creates a new BehaviorParameterHidUsage instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.BehaviorParameterHidUsage
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterHidUsage=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.BehaviorParameterHidUsage} BehaviorParameterHidUsage instance
             */
            BehaviorParameterHidUsage.create = function create(properties) {
                return new BehaviorParameterHidUsage(properties);
            };

            /**
             * Encodes the specified BehaviorParameterHidUsage message. Does not implicitly {@link cormoran.fast_keymap.BehaviorParameterHidUsage.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.BehaviorParameterHidUsage
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterHidUsage} message BehaviorParameterHidUsage message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorParameterHidUsage.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.keyboardMax != null && Object.hasOwnProperty.call(message, "keyboardMax"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.keyboardMax);
                if (message.consumerMax != null && Object.hasOwnProperty.call(message, "consumerMax"))
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.consumerMax);
                return writer;
            };

            /**
             * Encodes the specified BehaviorParameterHidUsage message, length delimited. Does not implicitly {@link cormoran.fast_keymap.BehaviorParameterHidUsage.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorParameterHidUsage
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterHidUsage} message BehaviorParameterHidUsage message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorParameterHidUsage.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a BehaviorParameterHidUsage message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.BehaviorParameterHidUsage
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.BehaviorParameterHidUsage} BehaviorParameterHidUsage
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorParameterHidUsage.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.BehaviorParameterHidUsage();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.keyboardMax = reader.uint32();
                            break;
                        }
                    case 2: {
                            message.consumerMax = reader.uint32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a BehaviorParameterHidUsage message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorParameterHidUsage
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.BehaviorParameterHidUsage} BehaviorParameterHidUsage
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorParameterHidUsage.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a BehaviorParameterHidUsage message.
             * @function verify
             * @memberof cormoran.fast_keymap.BehaviorParameterHidUsage
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BehaviorParameterHidUsage.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.keyboardMax != null && Object.hasOwnProperty.call(message, "keyboardMax"))
                    if (!$util.isInteger(message.keyboardMax))
                        return "keyboardMax: integer expected";
                if (message.consumerMax != null && Object.hasOwnProperty.call(message, "consumerMax"))
                    if (!$util.isInteger(message.consumerMax))
                        return "consumerMax: integer expected";
                return null;
            };

            /**
             * Creates a BehaviorParameterHidUsage message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.BehaviorParameterHidUsage
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.BehaviorParameterHidUsage} BehaviorParameterHidUsage
             */
            BehaviorParameterHidUsage.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.BehaviorParameterHidUsage)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.BehaviorParameterHidUsage: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.BehaviorParameterHidUsage();
                if (object.keyboardMax != null)
                    message.keyboardMax = object.keyboardMax >>> 0;
                if (object.consumerMax != null)
                    message.consumerMax = object.consumerMax >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a BehaviorParameterHidUsage message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.BehaviorParameterHidUsage
             * @static
             * @param {cormoran.fast_keymap.BehaviorParameterHidUsage} message BehaviorParameterHidUsage
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BehaviorParameterHidUsage.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.keyboardMax = 0;
                    object.consumerMax = 0;
                }
                if (message.keyboardMax != null && Object.hasOwnProperty.call(message, "keyboardMax"))
                    object.keyboardMax = message.keyboardMax;
                if (message.consumerMax != null && Object.hasOwnProperty.call(message, "consumerMax"))
                    object.consumerMax = message.consumerMax;
                return object;
            };

            /**
             * Converts this BehaviorParameterHidUsage to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.BehaviorParameterHidUsage
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BehaviorParameterHidUsage.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for BehaviorParameterHidUsage
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.BehaviorParameterHidUsage
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            BehaviorParameterHidUsage.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.BehaviorParameterHidUsage";
            };

            return BehaviorParameterHidUsage;
        })();

        fast_keymap.BehaviorParameterValueDescription = (function() {

            /**
             * Properties of a BehaviorParameterValueDescription.
             * @memberof cormoran.fast_keymap
             * @interface IBehaviorParameterValueDescription
             * @property {string|null} [name] BehaviorParameterValueDescription name
             * @property {cormoran.fast_keymap.IBehaviorParameterNil|null} [nil] BehaviorParameterValueDescription nil
             * @property {number|null} [constant] BehaviorParameterValueDescription constant
             * @property {cormoran.fast_keymap.IBehaviorParameterValueDescriptionRange|null} [range] BehaviorParameterValueDescription range
             * @property {cormoran.fast_keymap.IBehaviorParameterHidUsage|null} [hidUsage] BehaviorParameterValueDescription hidUsage
             * @property {cormoran.fast_keymap.IBehaviorParameterLayerId|null} [layerId] BehaviorParameterValueDescription layerId
             */

            /**
             * Constructs a new BehaviorParameterValueDescription.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a BehaviorParameterValueDescription.
             * @implements IBehaviorParameterValueDescription
             * @constructor
             * @param {cormoran.fast_keymap.IBehaviorParameterValueDescription=} [properties] Properties to set
             */
            function BehaviorParameterValueDescription(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * BehaviorParameterValueDescription name.
             * @member {string} name
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @instance
             */
            BehaviorParameterValueDescription.prototype.name = "";

            /**
             * BehaviorParameterValueDescription nil.
             * @member {cormoran.fast_keymap.IBehaviorParameterNil|null|undefined} nil
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @instance
             */
            BehaviorParameterValueDescription.prototype.nil = null;

            /**
             * BehaviorParameterValueDescription constant.
             * @member {number|null|undefined} constant
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @instance
             */
            BehaviorParameterValueDescription.prototype.constant = null;

            /**
             * BehaviorParameterValueDescription range.
             * @member {cormoran.fast_keymap.IBehaviorParameterValueDescriptionRange|null|undefined} range
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @instance
             */
            BehaviorParameterValueDescription.prototype.range = null;

            /**
             * BehaviorParameterValueDescription hidUsage.
             * @member {cormoran.fast_keymap.IBehaviorParameterHidUsage|null|undefined} hidUsage
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @instance
             */
            BehaviorParameterValueDescription.prototype.hidUsage = null;

            /**
             * BehaviorParameterValueDescription layerId.
             * @member {cormoran.fast_keymap.IBehaviorParameterLayerId|null|undefined} layerId
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @instance
             */
            BehaviorParameterValueDescription.prototype.layerId = null;

            // OneOf field names bound to virtual getters and setters
            let $oneOfFields;

            /**
             * BehaviorParameterValueDescription valueType.
             * @member {"nil"|"constant"|"range"|"hidUsage"|"layerId"|undefined} valueType
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @instance
             */
            Object.defineProperty(BehaviorParameterValueDescription.prototype, "valueType", {
                get: $util.oneOfGetter($oneOfFields = ["nil", "constant", "range", "hidUsage", "layerId"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new BehaviorParameterValueDescription instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterValueDescription=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.BehaviorParameterValueDescription} BehaviorParameterValueDescription instance
             */
            BehaviorParameterValueDescription.create = function create(properties) {
                return new BehaviorParameterValueDescription(properties);
            };

            /**
             * Encodes the specified BehaviorParameterValueDescription message. Does not implicitly {@link cormoran.fast_keymap.BehaviorParameterValueDescription.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterValueDescription} message BehaviorParameterValueDescription message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorParameterValueDescription.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                    writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
                if (message.nil != null && Object.hasOwnProperty.call(message, "nil"))
                    $root.cormoran.fast_keymap.BehaviorParameterNil.encode(message.nil, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
                if (message.constant != null && Object.hasOwnProperty.call(message, "constant"))
                    writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.constant);
                if (message.range != null && Object.hasOwnProperty.call(message, "range"))
                    $root.cormoran.fast_keymap.BehaviorParameterValueDescriptionRange.encode(message.range, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
                if (message.hidUsage != null && Object.hasOwnProperty.call(message, "hidUsage"))
                    $root.cormoran.fast_keymap.BehaviorParameterHidUsage.encode(message.hidUsage, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
                if (message.layerId != null && Object.hasOwnProperty.call(message, "layerId"))
                    $root.cormoran.fast_keymap.BehaviorParameterLayerId.encode(message.layerId, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified BehaviorParameterValueDescription message, length delimited. Does not implicitly {@link cormoran.fast_keymap.BehaviorParameterValueDescription.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @static
             * @param {cormoran.fast_keymap.IBehaviorParameterValueDescription} message BehaviorParameterValueDescription message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorParameterValueDescription.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a BehaviorParameterValueDescription message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.BehaviorParameterValueDescription} BehaviorParameterValueDescription
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorParameterValueDescription.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.BehaviorParameterValueDescription();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.name = reader.string();
                            break;
                        }
                    case 2: {
                            message.nil = $root.cormoran.fast_keymap.BehaviorParameterNil.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 3: {
                            message.constant = reader.uint32();
                            break;
                        }
                    case 4: {
                            message.range = $root.cormoran.fast_keymap.BehaviorParameterValueDescriptionRange.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 5: {
                            message.hidUsage = $root.cormoran.fast_keymap.BehaviorParameterHidUsage.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 6: {
                            message.layerId = $root.cormoran.fast_keymap.BehaviorParameterLayerId.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a BehaviorParameterValueDescription message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.BehaviorParameterValueDescription} BehaviorParameterValueDescription
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorParameterValueDescription.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a BehaviorParameterValueDescription message.
             * @function verify
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BehaviorParameterValueDescription.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                let properties = {};
                if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                    if (!$util.isString(message.name))
                        return "name: string expected";
                if (message.nil != null && Object.hasOwnProperty.call(message, "nil")) {
                    properties.valueType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.BehaviorParameterNil.verify(message.nil, long + 1);
                        if (error)
                            return "nil." + error;
                    }
                }
                if (message.constant != null && Object.hasOwnProperty.call(message, "constant")) {
                    if (properties.valueType === 1)
                        return "valueType: multiple values";
                    properties.valueType = 1;
                    if (!$util.isInteger(message.constant))
                        return "constant: integer expected";
                }
                if (message.range != null && Object.hasOwnProperty.call(message, "range")) {
                    if (properties.valueType === 1)
                        return "valueType: multiple values";
                    properties.valueType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.BehaviorParameterValueDescriptionRange.verify(message.range, long + 1);
                        if (error)
                            return "range." + error;
                    }
                }
                if (message.hidUsage != null && Object.hasOwnProperty.call(message, "hidUsage")) {
                    if (properties.valueType === 1)
                        return "valueType: multiple values";
                    properties.valueType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.BehaviorParameterHidUsage.verify(message.hidUsage, long + 1);
                        if (error)
                            return "hidUsage." + error;
                    }
                }
                if (message.layerId != null && Object.hasOwnProperty.call(message, "layerId")) {
                    if (properties.valueType === 1)
                        return "valueType: multiple values";
                    properties.valueType = 1;
                    {
                        let error = $root.cormoran.fast_keymap.BehaviorParameterLayerId.verify(message.layerId, long + 1);
                        if (error)
                            return "layerId." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a BehaviorParameterValueDescription message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.BehaviorParameterValueDescription} BehaviorParameterValueDescription
             */
            BehaviorParameterValueDescription.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.BehaviorParameterValueDescription)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.BehaviorParameterValueDescription: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.BehaviorParameterValueDescription();
                if (object.name != null)
                    message.name = String(object.name);
                if (object.nil != null) {
                    if (!$util.isObject(object.nil))
                        throw TypeError(".cormoran.fast_keymap.BehaviorParameterValueDescription.nil: object expected");
                    message.nil = $root.cormoran.fast_keymap.BehaviorParameterNil.fromObject(object.nil, long + 1);
                }
                if (object.constant != null)
                    message.constant = object.constant >>> 0;
                if (object.range != null) {
                    if (!$util.isObject(object.range))
                        throw TypeError(".cormoran.fast_keymap.BehaviorParameterValueDescription.range: object expected");
                    message.range = $root.cormoran.fast_keymap.BehaviorParameterValueDescriptionRange.fromObject(object.range, long + 1);
                }
                if (object.hidUsage != null) {
                    if (!$util.isObject(object.hidUsage))
                        throw TypeError(".cormoran.fast_keymap.BehaviorParameterValueDescription.hidUsage: object expected");
                    message.hidUsage = $root.cormoran.fast_keymap.BehaviorParameterHidUsage.fromObject(object.hidUsage, long + 1);
                }
                if (object.layerId != null) {
                    if (!$util.isObject(object.layerId))
                        throw TypeError(".cormoran.fast_keymap.BehaviorParameterValueDescription.layerId: object expected");
                    message.layerId = $root.cormoran.fast_keymap.BehaviorParameterLayerId.fromObject(object.layerId, long + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from a BehaviorParameterValueDescription message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @static
             * @param {cormoran.fast_keymap.BehaviorParameterValueDescription} message BehaviorParameterValueDescription
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BehaviorParameterValueDescription.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults)
                    object.name = "";
                if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message.nil != null && Object.hasOwnProperty.call(message, "nil")) {
                    object.nil = $root.cormoran.fast_keymap.BehaviorParameterNil.toObject(message.nil, options, q + 1);
                    if (options.oneofs)
                        object.valueType = "nil";
                }
                if (message.constant != null && Object.hasOwnProperty.call(message, "constant")) {
                    object.constant = message.constant;
                    if (options.oneofs)
                        object.valueType = "constant";
                }
                if (message.range != null && Object.hasOwnProperty.call(message, "range")) {
                    object.range = $root.cormoran.fast_keymap.BehaviorParameterValueDescriptionRange.toObject(message.range, options, q + 1);
                    if (options.oneofs)
                        object.valueType = "range";
                }
                if (message.hidUsage != null && Object.hasOwnProperty.call(message, "hidUsage")) {
                    object.hidUsage = $root.cormoran.fast_keymap.BehaviorParameterHidUsage.toObject(message.hidUsage, options, q + 1);
                    if (options.oneofs)
                        object.valueType = "hidUsage";
                }
                if (message.layerId != null && Object.hasOwnProperty.call(message, "layerId")) {
                    object.layerId = $root.cormoran.fast_keymap.BehaviorParameterLayerId.toObject(message.layerId, options, q + 1);
                    if (options.oneofs)
                        object.valueType = "layerId";
                }
                return object;
            };

            /**
             * Converts this BehaviorParameterValueDescription to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BehaviorParameterValueDescription.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for BehaviorParameterValueDescription
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.BehaviorParameterValueDescription
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            BehaviorParameterValueDescription.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.BehaviorParameterValueDescription";
            };

            return BehaviorParameterValueDescription;
        })();

        fast_keymap.BehaviorBinding = (function() {

            /**
             * Properties of a BehaviorBinding.
             * @memberof cormoran.fast_keymap
             * @interface IBehaviorBinding
             * @property {number|null} [behaviorId] BehaviorBinding behaviorId
             * @property {number|null} [param1] BehaviorBinding param1
             * @property {number|null} [param2] BehaviorBinding param2
             */

            /**
             * Constructs a new BehaviorBinding.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a BehaviorBinding.
             * @implements IBehaviorBinding
             * @constructor
             * @param {cormoran.fast_keymap.IBehaviorBinding=} [properties] Properties to set
             */
            function BehaviorBinding(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * BehaviorBinding behaviorId.
             * @member {number} behaviorId
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @instance
             */
            BehaviorBinding.prototype.behaviorId = 0;

            /**
             * BehaviorBinding param1.
             * @member {number} param1
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @instance
             */
            BehaviorBinding.prototype.param1 = 0;

            /**
             * BehaviorBinding param2.
             * @member {number} param2
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @instance
             */
            BehaviorBinding.prototype.param2 = 0;

            /**
             * Creates a new BehaviorBinding instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @static
             * @param {cormoran.fast_keymap.IBehaviorBinding=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.BehaviorBinding} BehaviorBinding instance
             */
            BehaviorBinding.create = function create(properties) {
                return new BehaviorBinding(properties);
            };

            /**
             * Encodes the specified BehaviorBinding message. Does not implicitly {@link cormoran.fast_keymap.BehaviorBinding.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @static
             * @param {cormoran.fast_keymap.IBehaviorBinding} message BehaviorBinding message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorBinding.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.behaviorId != null && Object.hasOwnProperty.call(message, "behaviorId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.behaviorId);
                if (message.param1 != null && Object.hasOwnProperty.call(message, "param1"))
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.param1);
                if (message.param2 != null && Object.hasOwnProperty.call(message, "param2"))
                    writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.param2);
                return writer;
            };

            /**
             * Encodes the specified BehaviorBinding message, length delimited. Does not implicitly {@link cormoran.fast_keymap.BehaviorBinding.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @static
             * @param {cormoran.fast_keymap.IBehaviorBinding} message BehaviorBinding message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            BehaviorBinding.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a BehaviorBinding message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.BehaviorBinding} BehaviorBinding
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorBinding.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.BehaviorBinding();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.behaviorId = reader.sint32();
                            break;
                        }
                    case 2: {
                            message.param1 = reader.uint32();
                            break;
                        }
                    case 3: {
                            message.param2 = reader.uint32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a BehaviorBinding message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.BehaviorBinding} BehaviorBinding
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            BehaviorBinding.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a BehaviorBinding message.
             * @function verify
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            BehaviorBinding.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.behaviorId != null && Object.hasOwnProperty.call(message, "behaviorId"))
                    if (!$util.isInteger(message.behaviorId))
                        return "behaviorId: integer expected";
                if (message.param1 != null && Object.hasOwnProperty.call(message, "param1"))
                    if (!$util.isInteger(message.param1))
                        return "param1: integer expected";
                if (message.param2 != null && Object.hasOwnProperty.call(message, "param2"))
                    if (!$util.isInteger(message.param2))
                        return "param2: integer expected";
                return null;
            };

            /**
             * Creates a BehaviorBinding message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.BehaviorBinding} BehaviorBinding
             */
            BehaviorBinding.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.BehaviorBinding)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.BehaviorBinding: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.BehaviorBinding();
                if (object.behaviorId != null)
                    message.behaviorId = object.behaviorId | 0;
                if (object.param1 != null)
                    message.param1 = object.param1 >>> 0;
                if (object.param2 != null)
                    message.param2 = object.param2 >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a BehaviorBinding message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @static
             * @param {cormoran.fast_keymap.BehaviorBinding} message BehaviorBinding
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            BehaviorBinding.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.behaviorId = 0;
                    object.param1 = 0;
                    object.param2 = 0;
                }
                if (message.behaviorId != null && Object.hasOwnProperty.call(message, "behaviorId"))
                    object.behaviorId = message.behaviorId;
                if (message.param1 != null && Object.hasOwnProperty.call(message, "param1"))
                    object.param1 = message.param1;
                if (message.param2 != null && Object.hasOwnProperty.call(message, "param2"))
                    object.param2 = message.param2;
                return object;
            };

            /**
             * Converts this BehaviorBinding to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            BehaviorBinding.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for BehaviorBinding
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.BehaviorBinding
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            BehaviorBinding.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.BehaviorBinding";
            };

            return BehaviorBinding;
        })();

        fast_keymap.Layer = (function() {

            /**
             * Properties of a Layer.
             * @memberof cormoran.fast_keymap
             * @interface ILayer
             * @property {number|null} [id] Layer id
             * @property {string|null} [name] Layer name
             * @property {Array.<cormoran.fast_keymap.IBehaviorBinding>|null} [bindings] Layer bindings
             */

            /**
             * Constructs a new Layer.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a Layer.
             * @implements ILayer
             * @constructor
             * @param {cormoran.fast_keymap.ILayer=} [properties] Properties to set
             */
            function Layer(properties) {
                this.bindings = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Layer id.
             * @member {number} id
             * @memberof cormoran.fast_keymap.Layer
             * @instance
             */
            Layer.prototype.id = 0;

            /**
             * Layer name.
             * @member {string} name
             * @memberof cormoran.fast_keymap.Layer
             * @instance
             */
            Layer.prototype.name = "";

            /**
             * Layer bindings.
             * @member {Array.<cormoran.fast_keymap.IBehaviorBinding>} bindings
             * @memberof cormoran.fast_keymap.Layer
             * @instance
             */
            Layer.prototype.bindings = $util.emptyArray;

            /**
             * Creates a new Layer instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.Layer
             * @static
             * @param {cormoran.fast_keymap.ILayer=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.Layer} Layer instance
             */
            Layer.create = function create(properties) {
                return new Layer(properties);
            };

            /**
             * Encodes the specified Layer message. Does not implicitly {@link cormoran.fast_keymap.Layer.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.Layer
             * @static
             * @param {cormoran.fast_keymap.ILayer} message Layer message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Layer.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.id);
                if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                    writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
                if (message.bindings != null && message.bindings.length)
                    for (let i = 0; i < message.bindings.length; ++i)
                        $root.cormoran.fast_keymap.BehaviorBinding.encode(message.bindings[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified Layer message, length delimited. Does not implicitly {@link cormoran.fast_keymap.Layer.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.Layer
             * @static
             * @param {cormoran.fast_keymap.ILayer} message Layer message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Layer.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Layer message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.Layer
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.Layer} Layer
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Layer.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.Layer();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.id = reader.uint32();
                            break;
                        }
                    case 2: {
                            message.name = reader.string();
                            break;
                        }
                    case 3: {
                            if (!(message.bindings && message.bindings.length))
                                message.bindings = [];
                            message.bindings.push($root.cormoran.fast_keymap.BehaviorBinding.decode(reader, reader.uint32(), undefined, long + 1));
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a Layer message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.Layer
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.Layer} Layer
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Layer.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Layer message.
             * @function verify
             * @memberof cormoran.fast_keymap.Layer
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Layer.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    if (!$util.isInteger(message.id))
                        return "id: integer expected";
                if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                    if (!$util.isString(message.name))
                        return "name: string expected";
                if (message.bindings != null && Object.hasOwnProperty.call(message, "bindings")) {
                    if (!Array.isArray(message.bindings))
                        return "bindings: array expected";
                    for (let i = 0; i < message.bindings.length; ++i) {
                        let error = $root.cormoran.fast_keymap.BehaviorBinding.verify(message.bindings[i], long + 1);
                        if (error)
                            return "bindings." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a Layer message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.Layer
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.Layer} Layer
             */
            Layer.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.Layer)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.Layer: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.Layer();
                if (object.id != null)
                    message.id = object.id >>> 0;
                if (object.name != null)
                    message.name = String(object.name);
                if (object.bindings) {
                    if (!Array.isArray(object.bindings))
                        throw TypeError(".cormoran.fast_keymap.Layer.bindings: array expected");
                    message.bindings = [];
                    for (let i = 0; i < object.bindings.length; ++i) {
                        if (!$util.isObject(object.bindings[i]))
                            throw TypeError(".cormoran.fast_keymap.Layer.bindings: object expected");
                        message.bindings[i] = $root.cormoran.fast_keymap.BehaviorBinding.fromObject(object.bindings[i], long + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a Layer message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.Layer
             * @static
             * @param {cormoran.fast_keymap.Layer} message Layer
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Layer.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.bindings = [];
                if (options.defaults) {
                    object.id = 0;
                    object.name = "";
                }
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    object.id = message.id;
                if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message.bindings && message.bindings.length) {
                    object.bindings = [];
                    for (let j = 0; j < message.bindings.length; ++j)
                        object.bindings[j] = $root.cormoran.fast_keymap.BehaviorBinding.toObject(message.bindings[j], options, q + 1);
                }
                return object;
            };

            /**
             * Converts this Layer to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.Layer
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Layer.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for Layer
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.Layer
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            Layer.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.Layer";
            };

            return Layer;
        })();

        fast_keymap.EditedBinding = (function() {

            /**
             * Properties of an EditedBinding.
             * @memberof cormoran.fast_keymap
             * @interface IEditedBinding
             * @property {number|null} [position] EditedBinding position
             * @property {cormoran.fast_keymap.IBehaviorBinding|null} [binding] EditedBinding binding
             */

            /**
             * Constructs a new EditedBinding.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents an EditedBinding.
             * @implements IEditedBinding
             * @constructor
             * @param {cormoran.fast_keymap.IEditedBinding=} [properties] Properties to set
             */
            function EditedBinding(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * EditedBinding position.
             * @member {number} position
             * @memberof cormoran.fast_keymap.EditedBinding
             * @instance
             */
            EditedBinding.prototype.position = 0;

            /**
             * EditedBinding binding.
             * @member {cormoran.fast_keymap.IBehaviorBinding|null|undefined} binding
             * @memberof cormoran.fast_keymap.EditedBinding
             * @instance
             */
            EditedBinding.prototype.binding = null;

            /**
             * Creates a new EditedBinding instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.EditedBinding
             * @static
             * @param {cormoran.fast_keymap.IEditedBinding=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.EditedBinding} EditedBinding instance
             */
            EditedBinding.create = function create(properties) {
                return new EditedBinding(properties);
            };

            /**
             * Encodes the specified EditedBinding message. Does not implicitly {@link cormoran.fast_keymap.EditedBinding.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.EditedBinding
             * @static
             * @param {cormoran.fast_keymap.IEditedBinding} message EditedBinding message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            EditedBinding.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.position != null && Object.hasOwnProperty.call(message, "position"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.position);
                if (message.binding != null && Object.hasOwnProperty.call(message, "binding"))
                    $root.cormoran.fast_keymap.BehaviorBinding.encode(message.binding, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified EditedBinding message, length delimited. Does not implicitly {@link cormoran.fast_keymap.EditedBinding.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.EditedBinding
             * @static
             * @param {cormoran.fast_keymap.IEditedBinding} message EditedBinding message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            EditedBinding.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes an EditedBinding message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.EditedBinding
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.EditedBinding} EditedBinding
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EditedBinding.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.EditedBinding();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.position = reader.uint32();
                            break;
                        }
                    case 2: {
                            message.binding = $root.cormoran.fast_keymap.BehaviorBinding.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes an EditedBinding message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.EditedBinding
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.EditedBinding} EditedBinding
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EditedBinding.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies an EditedBinding message.
             * @function verify
             * @memberof cormoran.fast_keymap.EditedBinding
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            EditedBinding.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.position != null && Object.hasOwnProperty.call(message, "position"))
                    if (!$util.isInteger(message.position))
                        return "position: integer expected";
                if (message.binding != null && Object.hasOwnProperty.call(message, "binding")) {
                    let error = $root.cormoran.fast_keymap.BehaviorBinding.verify(message.binding, long + 1);
                    if (error)
                        return "binding." + error;
                }
                return null;
            };

            /**
             * Creates an EditedBinding message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.EditedBinding
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.EditedBinding} EditedBinding
             */
            EditedBinding.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.EditedBinding)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.EditedBinding: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.EditedBinding();
                if (object.position != null)
                    message.position = object.position >>> 0;
                if (object.binding != null) {
                    if (!$util.isObject(object.binding))
                        throw TypeError(".cormoran.fast_keymap.EditedBinding.binding: object expected");
                    message.binding = $root.cormoran.fast_keymap.BehaviorBinding.fromObject(object.binding, long + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from an EditedBinding message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.EditedBinding
             * @static
             * @param {cormoran.fast_keymap.EditedBinding} message EditedBinding
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            EditedBinding.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.position = 0;
                    object.binding = null;
                }
                if (message.position != null && Object.hasOwnProperty.call(message, "position"))
                    object.position = message.position;
                if (message.binding != null && Object.hasOwnProperty.call(message, "binding"))
                    object.binding = $root.cormoran.fast_keymap.BehaviorBinding.toObject(message.binding, options, q + 1);
                return object;
            };

            /**
             * Converts this EditedBinding to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.EditedBinding
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            EditedBinding.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for EditedBinding
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.EditedBinding
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            EditedBinding.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.EditedBinding";
            };

            return EditedBinding;
        })();

        fast_keymap.EditedLayer = (function() {

            /**
             * Properties of an EditedLayer.
             * @memberof cormoran.fast_keymap
             * @interface IEditedLayer
             * @property {number|null} [id] EditedLayer id
             * @property {Array.<cormoran.fast_keymap.IEditedBinding>|null} [bindings] EditedLayer bindings
             */

            /**
             * Constructs a new EditedLayer.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents an EditedLayer.
             * @implements IEditedLayer
             * @constructor
             * @param {cormoran.fast_keymap.IEditedLayer=} [properties] Properties to set
             */
            function EditedLayer(properties) {
                this.bindings = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * EditedLayer id.
             * @member {number} id
             * @memberof cormoran.fast_keymap.EditedLayer
             * @instance
             */
            EditedLayer.prototype.id = 0;

            /**
             * EditedLayer bindings.
             * @member {Array.<cormoran.fast_keymap.IEditedBinding>} bindings
             * @memberof cormoran.fast_keymap.EditedLayer
             * @instance
             */
            EditedLayer.prototype.bindings = $util.emptyArray;

            /**
             * Creates a new EditedLayer instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.EditedLayer
             * @static
             * @param {cormoran.fast_keymap.IEditedLayer=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.EditedLayer} EditedLayer instance
             */
            EditedLayer.create = function create(properties) {
                return new EditedLayer(properties);
            };

            /**
             * Encodes the specified EditedLayer message. Does not implicitly {@link cormoran.fast_keymap.EditedLayer.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.EditedLayer
             * @static
             * @param {cormoran.fast_keymap.IEditedLayer} message EditedLayer message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            EditedLayer.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.id);
                if (message.bindings != null && message.bindings.length)
                    for (let i = 0; i < message.bindings.length; ++i)
                        $root.cormoran.fast_keymap.EditedBinding.encode(message.bindings[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified EditedLayer message, length delimited. Does not implicitly {@link cormoran.fast_keymap.EditedLayer.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.EditedLayer
             * @static
             * @param {cormoran.fast_keymap.IEditedLayer} message EditedLayer message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            EditedLayer.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes an EditedLayer message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.EditedLayer
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.EditedLayer} EditedLayer
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EditedLayer.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.EditedLayer();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.id = reader.uint32();
                            break;
                        }
                    case 2: {
                            if (!(message.bindings && message.bindings.length))
                                message.bindings = [];
                            message.bindings.push($root.cormoran.fast_keymap.EditedBinding.decode(reader, reader.uint32(), undefined, long + 1));
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes an EditedLayer message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.EditedLayer
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.EditedLayer} EditedLayer
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EditedLayer.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies an EditedLayer message.
             * @function verify
             * @memberof cormoran.fast_keymap.EditedLayer
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            EditedLayer.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    if (!$util.isInteger(message.id))
                        return "id: integer expected";
                if (message.bindings != null && Object.hasOwnProperty.call(message, "bindings")) {
                    if (!Array.isArray(message.bindings))
                        return "bindings: array expected";
                    for (let i = 0; i < message.bindings.length; ++i) {
                        let error = $root.cormoran.fast_keymap.EditedBinding.verify(message.bindings[i], long + 1);
                        if (error)
                            return "bindings." + error;
                    }
                }
                return null;
            };

            /**
             * Creates an EditedLayer message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.EditedLayer
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.EditedLayer} EditedLayer
             */
            EditedLayer.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.EditedLayer)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.EditedLayer: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.EditedLayer();
                if (object.id != null)
                    message.id = object.id >>> 0;
                if (object.bindings) {
                    if (!Array.isArray(object.bindings))
                        throw TypeError(".cormoran.fast_keymap.EditedLayer.bindings: array expected");
                    message.bindings = [];
                    for (let i = 0; i < object.bindings.length; ++i) {
                        if (!$util.isObject(object.bindings[i]))
                            throw TypeError(".cormoran.fast_keymap.EditedLayer.bindings: object expected");
                        message.bindings[i] = $root.cormoran.fast_keymap.EditedBinding.fromObject(object.bindings[i], long + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from an EditedLayer message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.EditedLayer
             * @static
             * @param {cormoran.fast_keymap.EditedLayer} message EditedLayer
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            EditedLayer.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.bindings = [];
                if (options.defaults)
                    object.id = 0;
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    object.id = message.id;
                if (message.bindings && message.bindings.length) {
                    object.bindings = [];
                    for (let j = 0; j < message.bindings.length; ++j)
                        object.bindings[j] = $root.cormoran.fast_keymap.EditedBinding.toObject(message.bindings[j], options, q + 1);
                }
                return object;
            };

            /**
             * Converts this EditedLayer to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.EditedLayer
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            EditedLayer.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for EditedLayer
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.EditedLayer
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            EditedLayer.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.EditedLayer";
            };

            return EditedLayer;
        })();

        fast_keymap.PendingLayer = (function() {

            /**
             * Properties of a PendingLayer.
             * @memberof cormoran.fast_keymap
             * @interface IPendingLayer
             * @property {number|null} [id] PendingLayer id
             * @property {Array.<number>|null} [positions] PendingLayer positions
             */

            /**
             * Constructs a new PendingLayer.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a PendingLayer.
             * @implements IPendingLayer
             * @constructor
             * @param {cormoran.fast_keymap.IPendingLayer=} [properties] Properties to set
             */
            function PendingLayer(properties) {
                this.positions = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * PendingLayer id.
             * @member {number} id
             * @memberof cormoran.fast_keymap.PendingLayer
             * @instance
             */
            PendingLayer.prototype.id = 0;

            /**
             * PendingLayer positions.
             * @member {Array.<number>} positions
             * @memberof cormoran.fast_keymap.PendingLayer
             * @instance
             */
            PendingLayer.prototype.positions = $util.emptyArray;

            /**
             * Creates a new PendingLayer instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.PendingLayer
             * @static
             * @param {cormoran.fast_keymap.IPendingLayer=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.PendingLayer} PendingLayer instance
             */
            PendingLayer.create = function create(properties) {
                return new PendingLayer(properties);
            };

            /**
             * Encodes the specified PendingLayer message. Does not implicitly {@link cormoran.fast_keymap.PendingLayer.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.PendingLayer
             * @static
             * @param {cormoran.fast_keymap.IPendingLayer} message PendingLayer message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PendingLayer.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.id);
                if (message.positions != null && message.positions.length) {
                    writer.uint32(/* id 2, wireType 2 =*/18).fork();
                    for (let i = 0; i < message.positions.length; ++i)
                        writer.uint32(message.positions[i]);
                    writer.ldelim();
                }
                return writer;
            };

            /**
             * Encodes the specified PendingLayer message, length delimited. Does not implicitly {@link cormoran.fast_keymap.PendingLayer.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.PendingLayer
             * @static
             * @param {cormoran.fast_keymap.IPendingLayer} message PendingLayer message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PendingLayer.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a PendingLayer message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.PendingLayer
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.PendingLayer} PendingLayer
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PendingLayer.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.PendingLayer();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.id = reader.uint32();
                            break;
                        }
                    case 2: {
                            if (!(message.positions && message.positions.length))
                                message.positions = [];
                            if ((tag & 7) === 2) {
                                let end2 = reader.uint32() + reader.pos;
                                if (end2 > reader.len)
                                    throw RangeError("index out of range");
                                reader.len = end2;
                                while (reader.pos < end2)
                                    message.positions.push(reader.uint32());
                                if (reader.pos !== end2)
                                    throw RangeError("index out of range");
                                reader.len = end;
                            } else
                                message.positions.push(reader.uint32());
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a PendingLayer message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.PendingLayer
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.PendingLayer} PendingLayer
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PendingLayer.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a PendingLayer message.
             * @function verify
             * @memberof cormoran.fast_keymap.PendingLayer
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            PendingLayer.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    if (!$util.isInteger(message.id))
                        return "id: integer expected";
                if (message.positions != null && Object.hasOwnProperty.call(message, "positions")) {
                    if (!Array.isArray(message.positions))
                        return "positions: array expected";
                    for (let i = 0; i < message.positions.length; ++i)
                        if (!$util.isInteger(message.positions[i]))
                            return "positions: integer[] expected";
                }
                return null;
            };

            /**
             * Creates a PendingLayer message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.PendingLayer
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.PendingLayer} PendingLayer
             */
            PendingLayer.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.PendingLayer)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.PendingLayer: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.PendingLayer();
                if (object.id != null)
                    message.id = object.id >>> 0;
                if (object.positions) {
                    if (!Array.isArray(object.positions))
                        throw TypeError(".cormoran.fast_keymap.PendingLayer.positions: array expected");
                    message.positions = [];
                    for (let i = 0; i < object.positions.length; ++i)
                        message.positions[i] = object.positions[i] >>> 0;
                }
                return message;
            };

            /**
             * Creates a plain object from a PendingLayer message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.PendingLayer
             * @static
             * @param {cormoran.fast_keymap.PendingLayer} message PendingLayer
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            PendingLayer.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.positions = [];
                if (options.defaults)
                    object.id = 0;
                if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                    object.id = message.id;
                if (message.positions && message.positions.length) {
                    object.positions = [];
                    for (let j = 0; j < message.positions.length; ++j)
                        object.positions[j] = message.positions[j];
                }
                return object;
            };

            /**
             * Converts this PendingLayer to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.PendingLayer
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            PendingLayer.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for PendingLayer
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.PendingLayer
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            PendingLayer.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.PendingLayer";
            };

            return PendingLayer;
        })();

        fast_keymap.PendingResponse = (function() {

            /**
             * Properties of a PendingResponse.
             * @memberof cormoran.fast_keymap
             * @interface IPendingResponse
             * @property {Array.<cormoran.fast_keymap.IPendingLayer>|null} [layers] PendingResponse layers
             */

            /**
             * Constructs a new PendingResponse.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a PendingResponse.
             * @implements IPendingResponse
             * @constructor
             * @param {cormoran.fast_keymap.IPendingResponse=} [properties] Properties to set
             */
            function PendingResponse(properties) {
                this.layers = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * PendingResponse layers.
             * @member {Array.<cormoran.fast_keymap.IPendingLayer>} layers
             * @memberof cormoran.fast_keymap.PendingResponse
             * @instance
             */
            PendingResponse.prototype.layers = $util.emptyArray;

            /**
             * Creates a new PendingResponse instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.PendingResponse
             * @static
             * @param {cormoran.fast_keymap.IPendingResponse=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.PendingResponse} PendingResponse instance
             */
            PendingResponse.create = function create(properties) {
                return new PendingResponse(properties);
            };

            /**
             * Encodes the specified PendingResponse message. Does not implicitly {@link cormoran.fast_keymap.PendingResponse.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.PendingResponse
             * @static
             * @param {cormoran.fast_keymap.IPendingResponse} message PendingResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PendingResponse.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.layers != null && message.layers.length)
                    for (let i = 0; i < message.layers.length; ++i)
                        $root.cormoran.fast_keymap.PendingLayer.encode(message.layers[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified PendingResponse message, length delimited. Does not implicitly {@link cormoran.fast_keymap.PendingResponse.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.PendingResponse
             * @static
             * @param {cormoran.fast_keymap.IPendingResponse} message PendingResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PendingResponse.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a PendingResponse message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.PendingResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.PendingResponse} PendingResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PendingResponse.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.PendingResponse();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            if (!(message.layers && message.layers.length))
                                message.layers = [];
                            message.layers.push($root.cormoran.fast_keymap.PendingLayer.decode(reader, reader.uint32(), undefined, long + 1));
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a PendingResponse message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.PendingResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.PendingResponse} PendingResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PendingResponse.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a PendingResponse message.
             * @function verify
             * @memberof cormoran.fast_keymap.PendingResponse
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            PendingResponse.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.layers != null && Object.hasOwnProperty.call(message, "layers")) {
                    if (!Array.isArray(message.layers))
                        return "layers: array expected";
                    for (let i = 0; i < message.layers.length; ++i) {
                        let error = $root.cormoran.fast_keymap.PendingLayer.verify(message.layers[i], long + 1);
                        if (error)
                            return "layers." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a PendingResponse message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.PendingResponse
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.PendingResponse} PendingResponse
             */
            PendingResponse.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.PendingResponse)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.PendingResponse: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.PendingResponse();
                if (object.layers) {
                    if (!Array.isArray(object.layers))
                        throw TypeError(".cormoran.fast_keymap.PendingResponse.layers: array expected");
                    message.layers = [];
                    for (let i = 0; i < object.layers.length; ++i) {
                        if (!$util.isObject(object.layers[i]))
                            throw TypeError(".cormoran.fast_keymap.PendingResponse.layers: object expected");
                        message.layers[i] = $root.cormoran.fast_keymap.PendingLayer.fromObject(object.layers[i], long + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a PendingResponse message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.PendingResponse
             * @static
             * @param {cormoran.fast_keymap.PendingResponse} message PendingResponse
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            PendingResponse.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.layers = [];
                if (message.layers && message.layers.length) {
                    object.layers = [];
                    for (let j = 0; j < message.layers.length; ++j)
                        object.layers[j] = $root.cormoran.fast_keymap.PendingLayer.toObject(message.layers[j], options, q + 1);
                }
                return object;
            };

            /**
             * Converts this PendingResponse to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.PendingResponse
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            PendingResponse.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for PendingResponse
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.PendingResponse
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            PendingResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.PendingResponse";
            };

            return PendingResponse;
        })();

        /**
         * LayoutDetailsMode enum.
         * @name cormoran.fast_keymap.LayoutDetailsMode
         * @enum {number}
         * @property {number} LAYOUT_DETAILS_NONE=0 LAYOUT_DETAILS_NONE value
         * @property {number} LAYOUT_DETAILS_ALL=1 LAYOUT_DETAILS_ALL value
         */
        fast_keymap.LayoutDetailsMode = (function() {
            const valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "LAYOUT_DETAILS_NONE"] = 0;
            values[valuesById[1] = "LAYOUT_DETAILS_ALL"] = 1;
            return values;
        })();

        fast_keymap.GetPhysicalLayoutsRequest = (function() {

            /**
             * Properties of a GetPhysicalLayoutsRequest.
             * @memberof cormoran.fast_keymap
             * @interface IGetPhysicalLayoutsRequest
             * @property {cormoran.fast_keymap.LayoutDetailsMode|null} [details] GetPhysicalLayoutsRequest details
             */

            /**
             * Constructs a new GetPhysicalLayoutsRequest.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a GetPhysicalLayoutsRequest.
             * @implements IGetPhysicalLayoutsRequest
             * @constructor
             * @param {cormoran.fast_keymap.IGetPhysicalLayoutsRequest=} [properties] Properties to set
             */
            function GetPhysicalLayoutsRequest(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * GetPhysicalLayoutsRequest details.
             * @member {cormoran.fast_keymap.LayoutDetailsMode} details
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutsRequest
             * @instance
             */
            GetPhysicalLayoutsRequest.prototype.details = 0;

            /**
             * Creates a new GetPhysicalLayoutsRequest instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutsRequest
             * @static
             * @param {cormoran.fast_keymap.IGetPhysicalLayoutsRequest=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.GetPhysicalLayoutsRequest} GetPhysicalLayoutsRequest instance
             */
            GetPhysicalLayoutsRequest.create = function create(properties) {
                return new GetPhysicalLayoutsRequest(properties);
            };

            /**
             * Encodes the specified GetPhysicalLayoutsRequest message. Does not implicitly {@link cormoran.fast_keymap.GetPhysicalLayoutsRequest.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutsRequest
             * @static
             * @param {cormoran.fast_keymap.IGetPhysicalLayoutsRequest} message GetPhysicalLayoutsRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetPhysicalLayoutsRequest.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.details != null && Object.hasOwnProperty.call(message, "details"))
                    writer.uint32(/* id 1, wireType 0 =*/8).int32(message.details);
                return writer;
            };

            /**
             * Encodes the specified GetPhysicalLayoutsRequest message, length delimited. Does not implicitly {@link cormoran.fast_keymap.GetPhysicalLayoutsRequest.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutsRequest
             * @static
             * @param {cormoran.fast_keymap.IGetPhysicalLayoutsRequest} message GetPhysicalLayoutsRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetPhysicalLayoutsRequest.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a GetPhysicalLayoutsRequest message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutsRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.GetPhysicalLayoutsRequest} GetPhysicalLayoutsRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetPhysicalLayoutsRequest.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.GetPhysicalLayoutsRequest();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.details = reader.int32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a GetPhysicalLayoutsRequest message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutsRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.GetPhysicalLayoutsRequest} GetPhysicalLayoutsRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetPhysicalLayoutsRequest.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a GetPhysicalLayoutsRequest message.
             * @function verify
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutsRequest
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            GetPhysicalLayoutsRequest.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.details != null && Object.hasOwnProperty.call(message, "details"))
                    switch (message.details) {
                    default:
                        return "details: enum value expected";
                    case 0:
                    case 1:
                        break;
                    }
                return null;
            };

            /**
             * Creates a GetPhysicalLayoutsRequest message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutsRequest
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.GetPhysicalLayoutsRequest} GetPhysicalLayoutsRequest
             */
            GetPhysicalLayoutsRequest.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.GetPhysicalLayoutsRequest)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.GetPhysicalLayoutsRequest: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.GetPhysicalLayoutsRequest();
                switch (object.details) {
                default:
                    if (typeof object.details === "number") {
                        message.details = object.details;
                        break;
                    }
                    break;
                case "LAYOUT_DETAILS_NONE":
                case 0:
                    message.details = 0;
                    break;
                case "LAYOUT_DETAILS_ALL":
                case 1:
                    message.details = 1;
                    break;
                }
                return message;
            };

            /**
             * Creates a plain object from a GetPhysicalLayoutsRequest message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutsRequest
             * @static
             * @param {cormoran.fast_keymap.GetPhysicalLayoutsRequest} message GetPhysicalLayoutsRequest
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            GetPhysicalLayoutsRequest.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults)
                    object.details = options.enums === String ? "LAYOUT_DETAILS_NONE" : 0;
                if (message.details != null && Object.hasOwnProperty.call(message, "details"))
                    object.details = options.enums === String ? $root.cormoran.fast_keymap.LayoutDetailsMode[message.details] === undefined ? message.details : $root.cormoran.fast_keymap.LayoutDetailsMode[message.details] : message.details;
                return object;
            };

            /**
             * Converts this GetPhysicalLayoutsRequest to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutsRequest
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            GetPhysicalLayoutsRequest.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for GetPhysicalLayoutsRequest
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutsRequest
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            GetPhysicalLayoutsRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.GetPhysicalLayoutsRequest";
            };

            return GetPhysicalLayoutsRequest;
        })();

        fast_keymap.GetPhysicalLayoutRequest = (function() {

            /**
             * Properties of a GetPhysicalLayoutRequest.
             * @memberof cormoran.fast_keymap
             * @interface IGetPhysicalLayoutRequest
             * @property {number|null} [layoutIndex] GetPhysicalLayoutRequest layoutIndex
             */

            /**
             * Constructs a new GetPhysicalLayoutRequest.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a GetPhysicalLayoutRequest.
             * @implements IGetPhysicalLayoutRequest
             * @constructor
             * @param {cormoran.fast_keymap.IGetPhysicalLayoutRequest=} [properties] Properties to set
             */
            function GetPhysicalLayoutRequest(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * GetPhysicalLayoutRequest layoutIndex.
             * @member {number} layoutIndex
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutRequest
             * @instance
             */
            GetPhysicalLayoutRequest.prototype.layoutIndex = 0;

            /**
             * Creates a new GetPhysicalLayoutRequest instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutRequest
             * @static
             * @param {cormoran.fast_keymap.IGetPhysicalLayoutRequest=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.GetPhysicalLayoutRequest} GetPhysicalLayoutRequest instance
             */
            GetPhysicalLayoutRequest.create = function create(properties) {
                return new GetPhysicalLayoutRequest(properties);
            };

            /**
             * Encodes the specified GetPhysicalLayoutRequest message. Does not implicitly {@link cormoran.fast_keymap.GetPhysicalLayoutRequest.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutRequest
             * @static
             * @param {cormoran.fast_keymap.IGetPhysicalLayoutRequest} message GetPhysicalLayoutRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetPhysicalLayoutRequest.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.layoutIndex != null && Object.hasOwnProperty.call(message, "layoutIndex"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.layoutIndex);
                return writer;
            };

            /**
             * Encodes the specified GetPhysicalLayoutRequest message, length delimited. Does not implicitly {@link cormoran.fast_keymap.GetPhysicalLayoutRequest.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutRequest
             * @static
             * @param {cormoran.fast_keymap.IGetPhysicalLayoutRequest} message GetPhysicalLayoutRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            GetPhysicalLayoutRequest.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a GetPhysicalLayoutRequest message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.GetPhysicalLayoutRequest} GetPhysicalLayoutRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetPhysicalLayoutRequest.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.GetPhysicalLayoutRequest();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.layoutIndex = reader.uint32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a GetPhysicalLayoutRequest message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.GetPhysicalLayoutRequest} GetPhysicalLayoutRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            GetPhysicalLayoutRequest.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a GetPhysicalLayoutRequest message.
             * @function verify
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutRequest
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            GetPhysicalLayoutRequest.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.layoutIndex != null && Object.hasOwnProperty.call(message, "layoutIndex"))
                    if (!$util.isInteger(message.layoutIndex))
                        return "layoutIndex: integer expected";
                return null;
            };

            /**
             * Creates a GetPhysicalLayoutRequest message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutRequest
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.GetPhysicalLayoutRequest} GetPhysicalLayoutRequest
             */
            GetPhysicalLayoutRequest.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.GetPhysicalLayoutRequest)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.GetPhysicalLayoutRequest: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.GetPhysicalLayoutRequest();
                if (object.layoutIndex != null)
                    message.layoutIndex = object.layoutIndex >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a GetPhysicalLayoutRequest message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutRequest
             * @static
             * @param {cormoran.fast_keymap.GetPhysicalLayoutRequest} message GetPhysicalLayoutRequest
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            GetPhysicalLayoutRequest.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults)
                    object.layoutIndex = 0;
                if (message.layoutIndex != null && Object.hasOwnProperty.call(message, "layoutIndex"))
                    object.layoutIndex = message.layoutIndex;
                return object;
            };

            /**
             * Converts this GetPhysicalLayoutRequest to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutRequest
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            GetPhysicalLayoutRequest.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for GetPhysicalLayoutRequest
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.GetPhysicalLayoutRequest
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            GetPhysicalLayoutRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.GetPhysicalLayoutRequest";
            };

            return GetPhysicalLayoutRequest;
        })();

        fast_keymap.PhysicalLayoutsResponse = (function() {

            /**
             * Properties of a PhysicalLayoutsResponse.
             * @memberof cormoran.fast_keymap
             * @interface IPhysicalLayoutsResponse
             * @property {number|null} [activeLayoutIndex] PhysicalLayoutsResponse activeLayoutIndex
             * @property {Array.<cormoran.fast_keymap.IPhysicalLayoutSummary>|null} [layouts] PhysicalLayoutsResponse layouts
             */

            /**
             * Constructs a new PhysicalLayoutsResponse.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a PhysicalLayoutsResponse.
             * @implements IPhysicalLayoutsResponse
             * @constructor
             * @param {cormoran.fast_keymap.IPhysicalLayoutsResponse=} [properties] Properties to set
             */
            function PhysicalLayoutsResponse(properties) {
                this.layouts = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * PhysicalLayoutsResponse activeLayoutIndex.
             * @member {number} activeLayoutIndex
             * @memberof cormoran.fast_keymap.PhysicalLayoutsResponse
             * @instance
             */
            PhysicalLayoutsResponse.prototype.activeLayoutIndex = 0;

            /**
             * PhysicalLayoutsResponse layouts.
             * @member {Array.<cormoran.fast_keymap.IPhysicalLayoutSummary>} layouts
             * @memberof cormoran.fast_keymap.PhysicalLayoutsResponse
             * @instance
             */
            PhysicalLayoutsResponse.prototype.layouts = $util.emptyArray;

            /**
             * Creates a new PhysicalLayoutsResponse instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.PhysicalLayoutsResponse
             * @static
             * @param {cormoran.fast_keymap.IPhysicalLayoutsResponse=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.PhysicalLayoutsResponse} PhysicalLayoutsResponse instance
             */
            PhysicalLayoutsResponse.create = function create(properties) {
                return new PhysicalLayoutsResponse(properties);
            };

            /**
             * Encodes the specified PhysicalLayoutsResponse message. Does not implicitly {@link cormoran.fast_keymap.PhysicalLayoutsResponse.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.PhysicalLayoutsResponse
             * @static
             * @param {cormoran.fast_keymap.IPhysicalLayoutsResponse} message PhysicalLayoutsResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PhysicalLayoutsResponse.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.activeLayoutIndex != null && Object.hasOwnProperty.call(message, "activeLayoutIndex"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.activeLayoutIndex);
                if (message.layouts != null && message.layouts.length)
                    for (let i = 0; i < message.layouts.length; ++i)
                        $root.cormoran.fast_keymap.PhysicalLayoutSummary.encode(message.layouts[i], writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified PhysicalLayoutsResponse message, length delimited. Does not implicitly {@link cormoran.fast_keymap.PhysicalLayoutsResponse.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.PhysicalLayoutsResponse
             * @static
             * @param {cormoran.fast_keymap.IPhysicalLayoutsResponse} message PhysicalLayoutsResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PhysicalLayoutsResponse.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a PhysicalLayoutsResponse message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.PhysicalLayoutsResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.PhysicalLayoutsResponse} PhysicalLayoutsResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PhysicalLayoutsResponse.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.PhysicalLayoutsResponse();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.activeLayoutIndex = reader.uint32();
                            break;
                        }
                    case 2: {
                            if (!(message.layouts && message.layouts.length))
                                message.layouts = [];
                            message.layouts.push($root.cormoran.fast_keymap.PhysicalLayoutSummary.decode(reader, reader.uint32(), undefined, long + 1));
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a PhysicalLayoutsResponse message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.PhysicalLayoutsResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.PhysicalLayoutsResponse} PhysicalLayoutsResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PhysicalLayoutsResponse.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a PhysicalLayoutsResponse message.
             * @function verify
             * @memberof cormoran.fast_keymap.PhysicalLayoutsResponse
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            PhysicalLayoutsResponse.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.activeLayoutIndex != null && Object.hasOwnProperty.call(message, "activeLayoutIndex"))
                    if (!$util.isInteger(message.activeLayoutIndex))
                        return "activeLayoutIndex: integer expected";
                if (message.layouts != null && Object.hasOwnProperty.call(message, "layouts")) {
                    if (!Array.isArray(message.layouts))
                        return "layouts: array expected";
                    for (let i = 0; i < message.layouts.length; ++i) {
                        let error = $root.cormoran.fast_keymap.PhysicalLayoutSummary.verify(message.layouts[i], long + 1);
                        if (error)
                            return "layouts." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a PhysicalLayoutsResponse message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.PhysicalLayoutsResponse
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.PhysicalLayoutsResponse} PhysicalLayoutsResponse
             */
            PhysicalLayoutsResponse.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.PhysicalLayoutsResponse)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.PhysicalLayoutsResponse: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.PhysicalLayoutsResponse();
                if (object.activeLayoutIndex != null)
                    message.activeLayoutIndex = object.activeLayoutIndex >>> 0;
                if (object.layouts) {
                    if (!Array.isArray(object.layouts))
                        throw TypeError(".cormoran.fast_keymap.PhysicalLayoutsResponse.layouts: array expected");
                    message.layouts = [];
                    for (let i = 0; i < object.layouts.length; ++i) {
                        if (!$util.isObject(object.layouts[i]))
                            throw TypeError(".cormoran.fast_keymap.PhysicalLayoutsResponse.layouts: object expected");
                        message.layouts[i] = $root.cormoran.fast_keymap.PhysicalLayoutSummary.fromObject(object.layouts[i], long + 1);
                    }
                }
                return message;
            };

            /**
             * Creates a plain object from a PhysicalLayoutsResponse message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.PhysicalLayoutsResponse
             * @static
             * @param {cormoran.fast_keymap.PhysicalLayoutsResponse} message PhysicalLayoutsResponse
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            PhysicalLayoutsResponse.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.layouts = [];
                if (options.defaults)
                    object.activeLayoutIndex = 0;
                if (message.activeLayoutIndex != null && Object.hasOwnProperty.call(message, "activeLayoutIndex"))
                    object.activeLayoutIndex = message.activeLayoutIndex;
                if (message.layouts && message.layouts.length) {
                    object.layouts = [];
                    for (let j = 0; j < message.layouts.length; ++j)
                        object.layouts[j] = $root.cormoran.fast_keymap.PhysicalLayoutSummary.toObject(message.layouts[j], options, q + 1);
                }
                return object;
            };

            /**
             * Converts this PhysicalLayoutsResponse to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.PhysicalLayoutsResponse
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            PhysicalLayoutsResponse.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for PhysicalLayoutsResponse
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.PhysicalLayoutsResponse
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            PhysicalLayoutsResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.PhysicalLayoutsResponse";
            };

            return PhysicalLayoutsResponse;
        })();

        fast_keymap.PhysicalLayoutResponse = (function() {

            /**
             * Properties of a PhysicalLayoutResponse.
             * @memberof cormoran.fast_keymap
             * @interface IPhysicalLayoutResponse
             * @property {number|null} [index] PhysicalLayoutResponse index
             * @property {cormoran.fast_keymap.IPhysicalLayoutSummary|null} [layout] PhysicalLayoutResponse layout
             */

            /**
             * Constructs a new PhysicalLayoutResponse.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a PhysicalLayoutResponse.
             * @implements IPhysicalLayoutResponse
             * @constructor
             * @param {cormoran.fast_keymap.IPhysicalLayoutResponse=} [properties] Properties to set
             */
            function PhysicalLayoutResponse(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * PhysicalLayoutResponse index.
             * @member {number} index
             * @memberof cormoran.fast_keymap.PhysicalLayoutResponse
             * @instance
             */
            PhysicalLayoutResponse.prototype.index = 0;

            /**
             * PhysicalLayoutResponse layout.
             * @member {cormoran.fast_keymap.IPhysicalLayoutSummary|null|undefined} layout
             * @memberof cormoran.fast_keymap.PhysicalLayoutResponse
             * @instance
             */
            PhysicalLayoutResponse.prototype.layout = null;

            /**
             * Creates a new PhysicalLayoutResponse instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.PhysicalLayoutResponse
             * @static
             * @param {cormoran.fast_keymap.IPhysicalLayoutResponse=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.PhysicalLayoutResponse} PhysicalLayoutResponse instance
             */
            PhysicalLayoutResponse.create = function create(properties) {
                return new PhysicalLayoutResponse(properties);
            };

            /**
             * Encodes the specified PhysicalLayoutResponse message. Does not implicitly {@link cormoran.fast_keymap.PhysicalLayoutResponse.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.PhysicalLayoutResponse
             * @static
             * @param {cormoran.fast_keymap.IPhysicalLayoutResponse} message PhysicalLayoutResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PhysicalLayoutResponse.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.index != null && Object.hasOwnProperty.call(message, "index"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.index);
                if (message.layout != null && Object.hasOwnProperty.call(message, "layout"))
                    $root.cormoran.fast_keymap.PhysicalLayoutSummary.encode(message.layout, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified PhysicalLayoutResponse message, length delimited. Does not implicitly {@link cormoran.fast_keymap.PhysicalLayoutResponse.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.PhysicalLayoutResponse
             * @static
             * @param {cormoran.fast_keymap.IPhysicalLayoutResponse} message PhysicalLayoutResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PhysicalLayoutResponse.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a PhysicalLayoutResponse message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.PhysicalLayoutResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.PhysicalLayoutResponse} PhysicalLayoutResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PhysicalLayoutResponse.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.PhysicalLayoutResponse();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.index = reader.uint32();
                            break;
                        }
                    case 2: {
                            message.layout = $root.cormoran.fast_keymap.PhysicalLayoutSummary.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a PhysicalLayoutResponse message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.PhysicalLayoutResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.PhysicalLayoutResponse} PhysicalLayoutResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PhysicalLayoutResponse.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a PhysicalLayoutResponse message.
             * @function verify
             * @memberof cormoran.fast_keymap.PhysicalLayoutResponse
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            PhysicalLayoutResponse.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.index != null && Object.hasOwnProperty.call(message, "index"))
                    if (!$util.isInteger(message.index))
                        return "index: integer expected";
                if (message.layout != null && Object.hasOwnProperty.call(message, "layout")) {
                    let error = $root.cormoran.fast_keymap.PhysicalLayoutSummary.verify(message.layout, long + 1);
                    if (error)
                        return "layout." + error;
                }
                return null;
            };

            /**
             * Creates a PhysicalLayoutResponse message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.PhysicalLayoutResponse
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.PhysicalLayoutResponse} PhysicalLayoutResponse
             */
            PhysicalLayoutResponse.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.PhysicalLayoutResponse)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.PhysicalLayoutResponse: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.PhysicalLayoutResponse();
                if (object.index != null)
                    message.index = object.index >>> 0;
                if (object.layout != null) {
                    if (!$util.isObject(object.layout))
                        throw TypeError(".cormoran.fast_keymap.PhysicalLayoutResponse.layout: object expected");
                    message.layout = $root.cormoran.fast_keymap.PhysicalLayoutSummary.fromObject(object.layout, long + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from a PhysicalLayoutResponse message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.PhysicalLayoutResponse
             * @static
             * @param {cormoran.fast_keymap.PhysicalLayoutResponse} message PhysicalLayoutResponse
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            PhysicalLayoutResponse.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.index = 0;
                    object.layout = null;
                }
                if (message.index != null && Object.hasOwnProperty.call(message, "index"))
                    object.index = message.index;
                if (message.layout != null && Object.hasOwnProperty.call(message, "layout"))
                    object.layout = $root.cormoran.fast_keymap.PhysicalLayoutSummary.toObject(message.layout, options, q + 1);
                return object;
            };

            /**
             * Converts this PhysicalLayoutResponse to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.PhysicalLayoutResponse
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            PhysicalLayoutResponse.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for PhysicalLayoutResponse
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.PhysicalLayoutResponse
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            PhysicalLayoutResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.PhysicalLayoutResponse";
            };

            return PhysicalLayoutResponse;
        })();

        fast_keymap.PhysicalLayoutSummary = (function() {

            /**
             * Properties of a PhysicalLayoutSummary.
             * @memberof cormoran.fast_keymap
             * @interface IPhysicalLayoutSummary
             * @property {string|null} [name] PhysicalLayoutSummary name
             * @property {number|null} [fp] PhysicalLayoutSummary fp
             * @property {Array.<cormoran.fast_keymap.IKeyPhysicalAttrs>|null} [keys] PhysicalLayoutSummary keys
             * @property {number|null} [defaultWidth] PhysicalLayoutSummary defaultWidth
             * @property {number|null} [defaultHeight] PhysicalLayoutSummary defaultHeight
             */

            /**
             * Constructs a new PhysicalLayoutSummary.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a PhysicalLayoutSummary.
             * @implements IPhysicalLayoutSummary
             * @constructor
             * @param {cormoran.fast_keymap.IPhysicalLayoutSummary=} [properties] Properties to set
             */
            function PhysicalLayoutSummary(properties) {
                this.keys = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * PhysicalLayoutSummary name.
             * @member {string} name
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @instance
             */
            PhysicalLayoutSummary.prototype.name = "";

            /**
             * PhysicalLayoutSummary fp.
             * @member {number} fp
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @instance
             */
            PhysicalLayoutSummary.prototype.fp = 0;

            /**
             * PhysicalLayoutSummary keys.
             * @member {Array.<cormoran.fast_keymap.IKeyPhysicalAttrs>} keys
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @instance
             */
            PhysicalLayoutSummary.prototype.keys = $util.emptyArray;

            /**
             * PhysicalLayoutSummary defaultWidth.
             * @member {number} defaultWidth
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @instance
             */
            PhysicalLayoutSummary.prototype.defaultWidth = 0;

            /**
             * PhysicalLayoutSummary defaultHeight.
             * @member {number} defaultHeight
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @instance
             */
            PhysicalLayoutSummary.prototype.defaultHeight = 0;

            /**
             * Creates a new PhysicalLayoutSummary instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @static
             * @param {cormoran.fast_keymap.IPhysicalLayoutSummary=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.PhysicalLayoutSummary} PhysicalLayoutSummary instance
             */
            PhysicalLayoutSummary.create = function create(properties) {
                return new PhysicalLayoutSummary(properties);
            };

            /**
             * Encodes the specified PhysicalLayoutSummary message. Does not implicitly {@link cormoran.fast_keymap.PhysicalLayoutSummary.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @static
             * @param {cormoran.fast_keymap.IPhysicalLayoutSummary} message PhysicalLayoutSummary message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PhysicalLayoutSummary.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                    writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
                if (message.fp != null && Object.hasOwnProperty.call(message, "fp"))
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.fp);
                if (message.keys != null && message.keys.length)
                    for (let i = 0; i < message.keys.length; ++i)
                        $root.cormoran.fast_keymap.KeyPhysicalAttrs.encode(message.keys[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
                if (message.defaultWidth != null && Object.hasOwnProperty.call(message, "defaultWidth"))
                    writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.defaultWidth);
                if (message.defaultHeight != null && Object.hasOwnProperty.call(message, "defaultHeight"))
                    writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.defaultHeight);
                return writer;
            };

            /**
             * Encodes the specified PhysicalLayoutSummary message, length delimited. Does not implicitly {@link cormoran.fast_keymap.PhysicalLayoutSummary.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @static
             * @param {cormoran.fast_keymap.IPhysicalLayoutSummary} message PhysicalLayoutSummary message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            PhysicalLayoutSummary.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a PhysicalLayoutSummary message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.PhysicalLayoutSummary} PhysicalLayoutSummary
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PhysicalLayoutSummary.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.PhysicalLayoutSummary();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.name = reader.string();
                            break;
                        }
                    case 2: {
                            message.fp = reader.uint32();
                            break;
                        }
                    case 3: {
                            if (!(message.keys && message.keys.length))
                                message.keys = [];
                            message.keys.push($root.cormoran.fast_keymap.KeyPhysicalAttrs.decode(reader, reader.uint32(), undefined, long + 1));
                            break;
                        }
                    case 4: {
                            message.defaultWidth = reader.sint32();
                            break;
                        }
                    case 5: {
                            message.defaultHeight = reader.sint32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a PhysicalLayoutSummary message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.PhysicalLayoutSummary} PhysicalLayoutSummary
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            PhysicalLayoutSummary.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a PhysicalLayoutSummary message.
             * @function verify
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            PhysicalLayoutSummary.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                    if (!$util.isString(message.name))
                        return "name: string expected";
                if (message.fp != null && Object.hasOwnProperty.call(message, "fp"))
                    if (!$util.isInteger(message.fp))
                        return "fp: integer expected";
                if (message.keys != null && Object.hasOwnProperty.call(message, "keys")) {
                    if (!Array.isArray(message.keys))
                        return "keys: array expected";
                    for (let i = 0; i < message.keys.length; ++i) {
                        let error = $root.cormoran.fast_keymap.KeyPhysicalAttrs.verify(message.keys[i], long + 1);
                        if (error)
                            return "keys." + error;
                    }
                }
                if (message.defaultWidth != null && Object.hasOwnProperty.call(message, "defaultWidth"))
                    if (!$util.isInteger(message.defaultWidth))
                        return "defaultWidth: integer expected";
                if (message.defaultHeight != null && Object.hasOwnProperty.call(message, "defaultHeight"))
                    if (!$util.isInteger(message.defaultHeight))
                        return "defaultHeight: integer expected";
                return null;
            };

            /**
             * Creates a PhysicalLayoutSummary message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.PhysicalLayoutSummary} PhysicalLayoutSummary
             */
            PhysicalLayoutSummary.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.PhysicalLayoutSummary)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.PhysicalLayoutSummary: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.PhysicalLayoutSummary();
                if (object.name != null)
                    message.name = String(object.name);
                if (object.fp != null)
                    message.fp = object.fp >>> 0;
                if (object.keys) {
                    if (!Array.isArray(object.keys))
                        throw TypeError(".cormoran.fast_keymap.PhysicalLayoutSummary.keys: array expected");
                    message.keys = [];
                    for (let i = 0; i < object.keys.length; ++i) {
                        if (!$util.isObject(object.keys[i]))
                            throw TypeError(".cormoran.fast_keymap.PhysicalLayoutSummary.keys: object expected");
                        message.keys[i] = $root.cormoran.fast_keymap.KeyPhysicalAttrs.fromObject(object.keys[i], long + 1);
                    }
                }
                if (object.defaultWidth != null)
                    message.defaultWidth = object.defaultWidth | 0;
                if (object.defaultHeight != null)
                    message.defaultHeight = object.defaultHeight | 0;
                return message;
            };

            /**
             * Creates a plain object from a PhysicalLayoutSummary message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @static
             * @param {cormoran.fast_keymap.PhysicalLayoutSummary} message PhysicalLayoutSummary
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            PhysicalLayoutSummary.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults)
                    object.keys = [];
                if (options.defaults) {
                    object.name = "";
                    object.fp = 0;
                    object.defaultWidth = 0;
                    object.defaultHeight = 0;
                }
                if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                    object.name = message.name;
                if (message.fp != null && Object.hasOwnProperty.call(message, "fp"))
                    object.fp = message.fp;
                if (message.keys && message.keys.length) {
                    object.keys = [];
                    for (let j = 0; j < message.keys.length; ++j)
                        object.keys[j] = $root.cormoran.fast_keymap.KeyPhysicalAttrs.toObject(message.keys[j], options, q + 1);
                }
                if (message.defaultWidth != null && Object.hasOwnProperty.call(message, "defaultWidth"))
                    object.defaultWidth = message.defaultWidth;
                if (message.defaultHeight != null && Object.hasOwnProperty.call(message, "defaultHeight"))
                    object.defaultHeight = message.defaultHeight;
                return object;
            };

            /**
             * Converts this PhysicalLayoutSummary to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            PhysicalLayoutSummary.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for PhysicalLayoutSummary
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.PhysicalLayoutSummary
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            PhysicalLayoutSummary.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.PhysicalLayoutSummary";
            };

            return PhysicalLayoutSummary;
        })();

        fast_keymap.KeyPhysicalAttrs = (function() {

            /**
             * Properties of a KeyPhysicalAttrs.
             * @memberof cormoran.fast_keymap
             * @interface IKeyPhysicalAttrs
             * @property {number|null} [width] KeyPhysicalAttrs width
             * @property {number|null} [height] KeyPhysicalAttrs height
             * @property {number|null} [x] KeyPhysicalAttrs x
             * @property {number|null} [y] KeyPhysicalAttrs y
             * @property {number|null} [r] KeyPhysicalAttrs r
             * @property {number|null} [rx] KeyPhysicalAttrs rx
             * @property {number|null} [ry] KeyPhysicalAttrs ry
             */

            /**
             * Constructs a new KeyPhysicalAttrs.
             * @memberof cormoran.fast_keymap
             * @classdesc Represents a KeyPhysicalAttrs.
             * @implements IKeyPhysicalAttrs
             * @constructor
             * @param {cormoran.fast_keymap.IKeyPhysicalAttrs=} [properties] Properties to set
             */
            function KeyPhysicalAttrs(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * KeyPhysicalAttrs width.
             * @member {number} width
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @instance
             */
            KeyPhysicalAttrs.prototype.width = 0;

            /**
             * KeyPhysicalAttrs height.
             * @member {number} height
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @instance
             */
            KeyPhysicalAttrs.prototype.height = 0;

            /**
             * KeyPhysicalAttrs x.
             * @member {number} x
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @instance
             */
            KeyPhysicalAttrs.prototype.x = 0;

            /**
             * KeyPhysicalAttrs y.
             * @member {number} y
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @instance
             */
            KeyPhysicalAttrs.prototype.y = 0;

            /**
             * KeyPhysicalAttrs r.
             * @member {number} r
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @instance
             */
            KeyPhysicalAttrs.prototype.r = 0;

            /**
             * KeyPhysicalAttrs rx.
             * @member {number} rx
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @instance
             */
            KeyPhysicalAttrs.prototype.rx = 0;

            /**
             * KeyPhysicalAttrs ry.
             * @member {number} ry
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @instance
             */
            KeyPhysicalAttrs.prototype.ry = 0;

            /**
             * Creates a new KeyPhysicalAttrs instance using the specified properties.
             * @function create
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @static
             * @param {cormoran.fast_keymap.IKeyPhysicalAttrs=} [properties] Properties to set
             * @returns {cormoran.fast_keymap.KeyPhysicalAttrs} KeyPhysicalAttrs instance
             */
            KeyPhysicalAttrs.create = function create(properties) {
                return new KeyPhysicalAttrs(properties);
            };

            /**
             * Encodes the specified KeyPhysicalAttrs message. Does not implicitly {@link cormoran.fast_keymap.KeyPhysicalAttrs.verify|verify} messages.
             * @function encode
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @static
             * @param {cormoran.fast_keymap.IKeyPhysicalAttrs} message KeyPhysicalAttrs message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            KeyPhysicalAttrs.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.width != null && Object.hasOwnProperty.call(message, "width"))
                    writer.uint32(/* id 1, wireType 0 =*/8).sint32(message.width);
                if (message.height != null && Object.hasOwnProperty.call(message, "height"))
                    writer.uint32(/* id 2, wireType 0 =*/16).sint32(message.height);
                if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                    writer.uint32(/* id 3, wireType 0 =*/24).sint32(message.x);
                if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                    writer.uint32(/* id 4, wireType 0 =*/32).sint32(message.y);
                if (message.r != null && Object.hasOwnProperty.call(message, "r"))
                    writer.uint32(/* id 5, wireType 0 =*/40).sint32(message.r);
                if (message.rx != null && Object.hasOwnProperty.call(message, "rx"))
                    writer.uint32(/* id 6, wireType 0 =*/48).sint32(message.rx);
                if (message.ry != null && Object.hasOwnProperty.call(message, "ry"))
                    writer.uint32(/* id 7, wireType 0 =*/56).sint32(message.ry);
                return writer;
            };

            /**
             * Encodes the specified KeyPhysicalAttrs message, length delimited. Does not implicitly {@link cormoran.fast_keymap.KeyPhysicalAttrs.verify|verify} messages.
             * @function encodeDelimited
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @static
             * @param {cormoran.fast_keymap.IKeyPhysicalAttrs} message KeyPhysicalAttrs message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            KeyPhysicalAttrs.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a KeyPhysicalAttrs message from the specified reader or buffer.
             * @function decode
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {cormoran.fast_keymap.KeyPhysicalAttrs} KeyPhysicalAttrs
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            KeyPhysicalAttrs.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.cormoran.fast_keymap.KeyPhysicalAttrs();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.width = reader.sint32();
                            break;
                        }
                    case 2: {
                            message.height = reader.sint32();
                            break;
                        }
                    case 3: {
                            message.x = reader.sint32();
                            break;
                        }
                    case 4: {
                            message.y = reader.sint32();
                            break;
                        }
                    case 5: {
                            message.r = reader.sint32();
                            break;
                        }
                    case 6: {
                            message.rx = reader.sint32();
                            break;
                        }
                    case 7: {
                            message.ry = reader.sint32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a KeyPhysicalAttrs message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {cormoran.fast_keymap.KeyPhysicalAttrs} KeyPhysicalAttrs
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            KeyPhysicalAttrs.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a KeyPhysicalAttrs message.
             * @function verify
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            KeyPhysicalAttrs.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.width != null && Object.hasOwnProperty.call(message, "width"))
                    if (!$util.isInteger(message.width))
                        return "width: integer expected";
                if (message.height != null && Object.hasOwnProperty.call(message, "height"))
                    if (!$util.isInteger(message.height))
                        return "height: integer expected";
                if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                    if (!$util.isInteger(message.x))
                        return "x: integer expected";
                if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                    if (!$util.isInteger(message.y))
                        return "y: integer expected";
                if (message.r != null && Object.hasOwnProperty.call(message, "r"))
                    if (!$util.isInteger(message.r))
                        return "r: integer expected";
                if (message.rx != null && Object.hasOwnProperty.call(message, "rx"))
                    if (!$util.isInteger(message.rx))
                        return "rx: integer expected";
                if (message.ry != null && Object.hasOwnProperty.call(message, "ry"))
                    if (!$util.isInteger(message.ry))
                        return "ry: integer expected";
                return null;
            };

            /**
             * Creates a KeyPhysicalAttrs message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {cormoran.fast_keymap.KeyPhysicalAttrs} KeyPhysicalAttrs
             */
            KeyPhysicalAttrs.fromObject = function fromObject(object, long) {
                if (object instanceof $root.cormoran.fast_keymap.KeyPhysicalAttrs)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".cormoran.fast_keymap.KeyPhysicalAttrs: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.cormoran.fast_keymap.KeyPhysicalAttrs();
                if (object.width != null)
                    message.width = object.width | 0;
                if (object.height != null)
                    message.height = object.height | 0;
                if (object.x != null)
                    message.x = object.x | 0;
                if (object.y != null)
                    message.y = object.y | 0;
                if (object.r != null)
                    message.r = object.r | 0;
                if (object.rx != null)
                    message.rx = object.rx | 0;
                if (object.ry != null)
                    message.ry = object.ry | 0;
                return message;
            };

            /**
             * Creates a plain object from a KeyPhysicalAttrs message. Also converts values to other types if specified.
             * @function toObject
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @static
             * @param {cormoran.fast_keymap.KeyPhysicalAttrs} message KeyPhysicalAttrs
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            KeyPhysicalAttrs.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.width = 0;
                    object.height = 0;
                    object.x = 0;
                    object.y = 0;
                    object.r = 0;
                    object.rx = 0;
                    object.ry = 0;
                }
                if (message.width != null && Object.hasOwnProperty.call(message, "width"))
                    object.width = message.width;
                if (message.height != null && Object.hasOwnProperty.call(message, "height"))
                    object.height = message.height;
                if (message.x != null && Object.hasOwnProperty.call(message, "x"))
                    object.x = message.x;
                if (message.y != null && Object.hasOwnProperty.call(message, "y"))
                    object.y = message.y;
                if (message.r != null && Object.hasOwnProperty.call(message, "r"))
                    object.r = message.r;
                if (message.rx != null && Object.hasOwnProperty.call(message, "rx"))
                    object.rx = message.rx;
                if (message.ry != null && Object.hasOwnProperty.call(message, "ry"))
                    object.ry = message.ry;
                return object;
            };

            /**
             * Converts this KeyPhysicalAttrs to JSON.
             * @function toJSON
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            KeyPhysicalAttrs.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for KeyPhysicalAttrs
             * @function getTypeUrl
             * @memberof cormoran.fast_keymap.KeyPhysicalAttrs
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            KeyPhysicalAttrs.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/cormoran.fast_keymap.KeyPhysicalAttrs";
            };

            return KeyPhysicalAttrs;
        })();

        return fast_keymap;
    })();

    return cormoran;
})();

export const zmk = $root.zmk = (() => {

    /**
     * Namespace zmk.
     * @exports zmk
     * @namespace
     */
    const zmk = {};

    zmk.input_stream = (function() {

        /**
         * Namespace input_stream.
         * @memberof zmk
         * @namespace
         */
        const input_stream = {};

        input_stream.EnableStreamRequest = (function() {

            /**
             * Properties of an EnableStreamRequest.
             * @memberof zmk.input_stream
             * @interface IEnableStreamRequest
             */

            /**
             * Constructs a new EnableStreamRequest.
             * @memberof zmk.input_stream
             * @classdesc Represents an EnableStreamRequest.
             * @implements IEnableStreamRequest
             * @constructor
             * @param {zmk.input_stream.IEnableStreamRequest=} [properties] Properties to set
             */
            function EnableStreamRequest(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Creates a new EnableStreamRequest instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.EnableStreamRequest
             * @static
             * @param {zmk.input_stream.IEnableStreamRequest=} [properties] Properties to set
             * @returns {zmk.input_stream.EnableStreamRequest} EnableStreamRequest instance
             */
            EnableStreamRequest.create = function create(properties) {
                return new EnableStreamRequest(properties);
            };

            /**
             * Encodes the specified EnableStreamRequest message. Does not implicitly {@link zmk.input_stream.EnableStreamRequest.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.EnableStreamRequest
             * @static
             * @param {zmk.input_stream.IEnableStreamRequest} message EnableStreamRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            EnableStreamRequest.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                return writer;
            };

            /**
             * Encodes the specified EnableStreamRequest message, length delimited. Does not implicitly {@link zmk.input_stream.EnableStreamRequest.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.EnableStreamRequest
             * @static
             * @param {zmk.input_stream.IEnableStreamRequest} message EnableStreamRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            EnableStreamRequest.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes an EnableStreamRequest message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.EnableStreamRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.EnableStreamRequest} EnableStreamRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EnableStreamRequest.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.EnableStreamRequest();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes an EnableStreamRequest message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.EnableStreamRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.EnableStreamRequest} EnableStreamRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            EnableStreamRequest.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies an EnableStreamRequest message.
             * @function verify
             * @memberof zmk.input_stream.EnableStreamRequest
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            EnableStreamRequest.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                return null;
            };

            /**
             * Creates an EnableStreamRequest message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.EnableStreamRequest
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.EnableStreamRequest} EnableStreamRequest
             */
            EnableStreamRequest.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.EnableStreamRequest)
                    return object;
                return new $root.zmk.input_stream.EnableStreamRequest();
            };

            /**
             * Creates a plain object from an EnableStreamRequest message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.EnableStreamRequest
             * @static
             * @param {zmk.input_stream.EnableStreamRequest} message EnableStreamRequest
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            EnableStreamRequest.toObject = function toObject() {
                return {};
            };

            /**
             * Converts this EnableStreamRequest to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.EnableStreamRequest
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            EnableStreamRequest.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for EnableStreamRequest
             * @function getTypeUrl
             * @memberof zmk.input_stream.EnableStreamRequest
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            EnableStreamRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.EnableStreamRequest";
            };

            return EnableStreamRequest;
        })();

        input_stream.DisableStreamRequest = (function() {

            /**
             * Properties of a DisableStreamRequest.
             * @memberof zmk.input_stream
             * @interface IDisableStreamRequest
             */

            /**
             * Constructs a new DisableStreamRequest.
             * @memberof zmk.input_stream
             * @classdesc Represents a DisableStreamRequest.
             * @implements IDisableStreamRequest
             * @constructor
             * @param {zmk.input_stream.IDisableStreamRequest=} [properties] Properties to set
             */
            function DisableStreamRequest(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Creates a new DisableStreamRequest instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.DisableStreamRequest
             * @static
             * @param {zmk.input_stream.IDisableStreamRequest=} [properties] Properties to set
             * @returns {zmk.input_stream.DisableStreamRequest} DisableStreamRequest instance
             */
            DisableStreamRequest.create = function create(properties) {
                return new DisableStreamRequest(properties);
            };

            /**
             * Encodes the specified DisableStreamRequest message. Does not implicitly {@link zmk.input_stream.DisableStreamRequest.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.DisableStreamRequest
             * @static
             * @param {zmk.input_stream.IDisableStreamRequest} message DisableStreamRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            DisableStreamRequest.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                return writer;
            };

            /**
             * Encodes the specified DisableStreamRequest message, length delimited. Does not implicitly {@link zmk.input_stream.DisableStreamRequest.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.DisableStreamRequest
             * @static
             * @param {zmk.input_stream.IDisableStreamRequest} message DisableStreamRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            DisableStreamRequest.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a DisableStreamRequest message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.DisableStreamRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.DisableStreamRequest} DisableStreamRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            DisableStreamRequest.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.DisableStreamRequest();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a DisableStreamRequest message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.DisableStreamRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.DisableStreamRequest} DisableStreamRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            DisableStreamRequest.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a DisableStreamRequest message.
             * @function verify
             * @memberof zmk.input_stream.DisableStreamRequest
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            DisableStreamRequest.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                return null;
            };

            /**
             * Creates a DisableStreamRequest message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.DisableStreamRequest
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.DisableStreamRequest} DisableStreamRequest
             */
            DisableStreamRequest.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.DisableStreamRequest)
                    return object;
                return new $root.zmk.input_stream.DisableStreamRequest();
            };

            /**
             * Creates a plain object from a DisableStreamRequest message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.DisableStreamRequest
             * @static
             * @param {zmk.input_stream.DisableStreamRequest} message DisableStreamRequest
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            DisableStreamRequest.toObject = function toObject() {
                return {};
            };

            /**
             * Converts this DisableStreamRequest to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.DisableStreamRequest
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            DisableStreamRequest.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for DisableStreamRequest
             * @function getTypeUrl
             * @memberof zmk.input_stream.DisableStreamRequest
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            DisableStreamRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.DisableStreamRequest";
            };

            return DisableStreamRequest;
        })();

        input_stream.SubscribeRequest = (function() {

            /**
             * Properties of a SubscribeRequest.
             * @memberof zmk.input_stream
             * @interface ISubscribeRequest
             * @property {boolean|null} [keys] SubscribeRequest keys
             * @property {boolean|null} [layers] SubscribeRequest layers
             */

            /**
             * Constructs a new SubscribeRequest.
             * @memberof zmk.input_stream
             * @classdesc Represents a SubscribeRequest.
             * @implements ISubscribeRequest
             * @constructor
             * @param {zmk.input_stream.ISubscribeRequest=} [properties] Properties to set
             */
            function SubscribeRequest(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * SubscribeRequest keys.
             * @member {boolean} keys
             * @memberof zmk.input_stream.SubscribeRequest
             * @instance
             */
            SubscribeRequest.prototype.keys = false;

            /**
             * SubscribeRequest layers.
             * @member {boolean} layers
             * @memberof zmk.input_stream.SubscribeRequest
             * @instance
             */
            SubscribeRequest.prototype.layers = false;

            /**
             * Creates a new SubscribeRequest instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.SubscribeRequest
             * @static
             * @param {zmk.input_stream.ISubscribeRequest=} [properties] Properties to set
             * @returns {zmk.input_stream.SubscribeRequest} SubscribeRequest instance
             */
            SubscribeRequest.create = function create(properties) {
                return new SubscribeRequest(properties);
            };

            /**
             * Encodes the specified SubscribeRequest message. Does not implicitly {@link zmk.input_stream.SubscribeRequest.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.SubscribeRequest
             * @static
             * @param {zmk.input_stream.ISubscribeRequest} message SubscribeRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            SubscribeRequest.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.keys != null && Object.hasOwnProperty.call(message, "keys"))
                    writer.uint32(/* id 1, wireType 0 =*/8).bool(message.keys);
                if (message.layers != null && Object.hasOwnProperty.call(message, "layers"))
                    writer.uint32(/* id 2, wireType 0 =*/16).bool(message.layers);
                return writer;
            };

            /**
             * Encodes the specified SubscribeRequest message, length delimited. Does not implicitly {@link zmk.input_stream.SubscribeRequest.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.SubscribeRequest
             * @static
             * @param {zmk.input_stream.ISubscribeRequest} message SubscribeRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            SubscribeRequest.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a SubscribeRequest message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.SubscribeRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.SubscribeRequest} SubscribeRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            SubscribeRequest.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.SubscribeRequest();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.keys = reader.bool();
                            break;
                        }
                    case 2: {
                            message.layers = reader.bool();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a SubscribeRequest message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.SubscribeRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.SubscribeRequest} SubscribeRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            SubscribeRequest.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a SubscribeRequest message.
             * @function verify
             * @memberof zmk.input_stream.SubscribeRequest
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            SubscribeRequest.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.keys != null && Object.hasOwnProperty.call(message, "keys"))
                    if (typeof message.keys !== "boolean")
                        return "keys: boolean expected";
                if (message.layers != null && Object.hasOwnProperty.call(message, "layers"))
                    if (typeof message.layers !== "boolean")
                        return "layers: boolean expected";
                return null;
            };

            /**
             * Creates a SubscribeRequest message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.SubscribeRequest
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.SubscribeRequest} SubscribeRequest
             */
            SubscribeRequest.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.SubscribeRequest)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.SubscribeRequest: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.SubscribeRequest();
                if (object.keys != null)
                    message.keys = Boolean(object.keys);
                if (object.layers != null)
                    message.layers = Boolean(object.layers);
                return message;
            };

            /**
             * Creates a plain object from a SubscribeRequest message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.SubscribeRequest
             * @static
             * @param {zmk.input_stream.SubscribeRequest} message SubscribeRequest
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            SubscribeRequest.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.keys = false;
                    object.layers = false;
                }
                if (message.keys != null && Object.hasOwnProperty.call(message, "keys"))
                    object.keys = message.keys;
                if (message.layers != null && Object.hasOwnProperty.call(message, "layers"))
                    object.layers = message.layers;
                return object;
            };

            /**
             * Converts this SubscribeRequest to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.SubscribeRequest
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            SubscribeRequest.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for SubscribeRequest
             * @function getTypeUrl
             * @memberof zmk.input_stream.SubscribeRequest
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            SubscribeRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.SubscribeRequest";
            };

            return SubscribeRequest;
        })();

        input_stream.RegisterRequest = (function() {

            /**
             * Properties of a RegisterRequest.
             * @memberof zmk.input_stream
             * @interface IRegisterRequest
             * @property {Uint8Array|null} [publicKey] RegisterRequest publicKey
             */

            /**
             * Constructs a new RegisterRequest.
             * @memberof zmk.input_stream
             * @classdesc Represents a RegisterRequest.
             * @implements IRegisterRequest
             * @constructor
             * @param {zmk.input_stream.IRegisterRequest=} [properties] Properties to set
             */
            function RegisterRequest(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * RegisterRequest publicKey.
             * @member {Uint8Array} publicKey
             * @memberof zmk.input_stream.RegisterRequest
             * @instance
             */
            RegisterRequest.prototype.publicKey = $util.newBuffer([]);

            /**
             * Creates a new RegisterRequest instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.RegisterRequest
             * @static
             * @param {zmk.input_stream.IRegisterRequest=} [properties] Properties to set
             * @returns {zmk.input_stream.RegisterRequest} RegisterRequest instance
             */
            RegisterRequest.create = function create(properties) {
                return new RegisterRequest(properties);
            };

            /**
             * Encodes the specified RegisterRequest message. Does not implicitly {@link zmk.input_stream.RegisterRequest.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.RegisterRequest
             * @static
             * @param {zmk.input_stream.IRegisterRequest} message RegisterRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            RegisterRequest.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.publicKey != null && Object.hasOwnProperty.call(message, "publicKey"))
                    writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.publicKey);
                return writer;
            };

            /**
             * Encodes the specified RegisterRequest message, length delimited. Does not implicitly {@link zmk.input_stream.RegisterRequest.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.RegisterRequest
             * @static
             * @param {zmk.input_stream.IRegisterRequest} message RegisterRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            RegisterRequest.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a RegisterRequest message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.RegisterRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.RegisterRequest} RegisterRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            RegisterRequest.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.RegisterRequest();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.publicKey = reader.bytes();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a RegisterRequest message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.RegisterRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.RegisterRequest} RegisterRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            RegisterRequest.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a RegisterRequest message.
             * @function verify
             * @memberof zmk.input_stream.RegisterRequest
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            RegisterRequest.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.publicKey != null && Object.hasOwnProperty.call(message, "publicKey"))
                    if (!(message.publicKey && typeof message.publicKey.length === "number" || $util.isString(message.publicKey)))
                        return "publicKey: buffer expected";
                return null;
            };

            /**
             * Creates a RegisterRequest message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.RegisterRequest
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.RegisterRequest} RegisterRequest
             */
            RegisterRequest.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.RegisterRequest)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.RegisterRequest: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.RegisterRequest();
                if (object.publicKey != null)
                    if (typeof object.publicKey === "string")
                        $util.base64.decode(object.publicKey, message.publicKey = $util.newBuffer($util.base64.length(object.publicKey)), 0);
                    else if (object.publicKey.length >= 0)
                        message.publicKey = object.publicKey;
                return message;
            };

            /**
             * Creates a plain object from a RegisterRequest message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.RegisterRequest
             * @static
             * @param {zmk.input_stream.RegisterRequest} message RegisterRequest
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            RegisterRequest.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults)
                    if (options.bytes === String)
                        object.publicKey = "";
                    else {
                        object.publicKey = [];
                        if (options.bytes !== Array)
                            object.publicKey = $util.newBuffer(object.publicKey);
                    }
                if (message.publicKey != null && Object.hasOwnProperty.call(message, "publicKey"))
                    object.publicKey = options.bytes === String ? $util.base64.encode(message.publicKey, 0, message.publicKey.length) : options.bytes === Array ? Array.prototype.slice.call(message.publicKey) : message.publicKey;
                return object;
            };

            /**
             * Converts this RegisterRequest to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.RegisterRequest
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            RegisterRequest.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for RegisterRequest
             * @function getTypeUrl
             * @memberof zmk.input_stream.RegisterRequest
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            RegisterRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.RegisterRequest";
            };

            return RegisterRequest;
        })();

        input_stream.RevokeRequest = (function() {

            /**
             * Properties of a RevokeRequest.
             * @memberof zmk.input_stream
             * @interface IRevokeRequest
             * @property {Uint8Array|null} [publicKey] RevokeRequest publicKey
             * @property {boolean|null} [all] RevokeRequest all
             */

            /**
             * Constructs a new RevokeRequest.
             * @memberof zmk.input_stream
             * @classdesc Represents a RevokeRequest.
             * @implements IRevokeRequest
             * @constructor
             * @param {zmk.input_stream.IRevokeRequest=} [properties] Properties to set
             */
            function RevokeRequest(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * RevokeRequest publicKey.
             * @member {Uint8Array} publicKey
             * @memberof zmk.input_stream.RevokeRequest
             * @instance
             */
            RevokeRequest.prototype.publicKey = $util.newBuffer([]);

            /**
             * RevokeRequest all.
             * @member {boolean} all
             * @memberof zmk.input_stream.RevokeRequest
             * @instance
             */
            RevokeRequest.prototype.all = false;

            /**
             * Creates a new RevokeRequest instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.RevokeRequest
             * @static
             * @param {zmk.input_stream.IRevokeRequest=} [properties] Properties to set
             * @returns {zmk.input_stream.RevokeRequest} RevokeRequest instance
             */
            RevokeRequest.create = function create(properties) {
                return new RevokeRequest(properties);
            };

            /**
             * Encodes the specified RevokeRequest message. Does not implicitly {@link zmk.input_stream.RevokeRequest.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.RevokeRequest
             * @static
             * @param {zmk.input_stream.IRevokeRequest} message RevokeRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            RevokeRequest.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.publicKey != null && Object.hasOwnProperty.call(message, "publicKey"))
                    writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.publicKey);
                if (message.all != null && Object.hasOwnProperty.call(message, "all"))
                    writer.uint32(/* id 2, wireType 0 =*/16).bool(message.all);
                return writer;
            };

            /**
             * Encodes the specified RevokeRequest message, length delimited. Does not implicitly {@link zmk.input_stream.RevokeRequest.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.RevokeRequest
             * @static
             * @param {zmk.input_stream.IRevokeRequest} message RevokeRequest message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            RevokeRequest.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a RevokeRequest message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.RevokeRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.RevokeRequest} RevokeRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            RevokeRequest.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.RevokeRequest();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.publicKey = reader.bytes();
                            break;
                        }
                    case 2: {
                            message.all = reader.bool();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a RevokeRequest message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.RevokeRequest
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.RevokeRequest} RevokeRequest
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            RevokeRequest.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a RevokeRequest message.
             * @function verify
             * @memberof zmk.input_stream.RevokeRequest
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            RevokeRequest.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.publicKey != null && Object.hasOwnProperty.call(message, "publicKey"))
                    if (!(message.publicKey && typeof message.publicKey.length === "number" || $util.isString(message.publicKey)))
                        return "publicKey: buffer expected";
                if (message.all != null && Object.hasOwnProperty.call(message, "all"))
                    if (typeof message.all !== "boolean")
                        return "all: boolean expected";
                return null;
            };

            /**
             * Creates a RevokeRequest message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.RevokeRequest
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.RevokeRequest} RevokeRequest
             */
            RevokeRequest.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.RevokeRequest)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.RevokeRequest: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.RevokeRequest();
                if (object.publicKey != null)
                    if (typeof object.publicKey === "string")
                        $util.base64.decode(object.publicKey, message.publicKey = $util.newBuffer($util.base64.length(object.publicKey)), 0);
                    else if (object.publicKey.length >= 0)
                        message.publicKey = object.publicKey;
                if (object.all != null)
                    message.all = Boolean(object.all);
                return message;
            };

            /**
             * Creates a plain object from a RevokeRequest message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.RevokeRequest
             * @static
             * @param {zmk.input_stream.RevokeRequest} message RevokeRequest
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            RevokeRequest.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    if (options.bytes === String)
                        object.publicKey = "";
                    else {
                        object.publicKey = [];
                        if (options.bytes !== Array)
                            object.publicKey = $util.newBuffer(object.publicKey);
                    }
                    object.all = false;
                }
                if (message.publicKey != null && Object.hasOwnProperty.call(message, "publicKey"))
                    object.publicKey = options.bytes === String ? $util.base64.encode(message.publicKey, 0, message.publicKey.length) : options.bytes === Array ? Array.prototype.slice.call(message.publicKey) : message.publicKey;
                if (message.all != null && Object.hasOwnProperty.call(message, "all"))
                    object.all = message.all;
                return object;
            };

            /**
             * Converts this RevokeRequest to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.RevokeRequest
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            RevokeRequest.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for RevokeRequest
             * @function getTypeUrl
             * @memberof zmk.input_stream.RevokeRequest
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            RevokeRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.RevokeRequest";
            };

            return RevokeRequest;
        })();

        input_stream.SecurePacket = (function() {

            /**
             * Properties of a SecurePacket.
             * @memberof zmk.input_stream
             * @interface ISecurePacket
             * @property {number|null} [sessionId] SecurePacket sessionId
             * @property {number|null} [counter] SecurePacket counter
             * @property {Uint8Array|null} [payload] SecurePacket payload
             */

            /**
             * Constructs a new SecurePacket.
             * @memberof zmk.input_stream
             * @classdesc Represents a SecurePacket.
             * @implements ISecurePacket
             * @constructor
             * @param {zmk.input_stream.ISecurePacket=} [properties] Properties to set
             */
            function SecurePacket(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * SecurePacket sessionId.
             * @member {number} sessionId
             * @memberof zmk.input_stream.SecurePacket
             * @instance
             */
            SecurePacket.prototype.sessionId = 0;

            /**
             * SecurePacket counter.
             * @member {number} counter
             * @memberof zmk.input_stream.SecurePacket
             * @instance
             */
            SecurePacket.prototype.counter = 0;

            /**
             * SecurePacket payload.
             * @member {Uint8Array} payload
             * @memberof zmk.input_stream.SecurePacket
             * @instance
             */
            SecurePacket.prototype.payload = $util.newBuffer([]);

            /**
             * Creates a new SecurePacket instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.SecurePacket
             * @static
             * @param {zmk.input_stream.ISecurePacket=} [properties] Properties to set
             * @returns {zmk.input_stream.SecurePacket} SecurePacket instance
             */
            SecurePacket.create = function create(properties) {
                return new SecurePacket(properties);
            };

            /**
             * Encodes the specified SecurePacket message. Does not implicitly {@link zmk.input_stream.SecurePacket.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.SecurePacket
             * @static
             * @param {zmk.input_stream.ISecurePacket} message SecurePacket message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            SecurePacket.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.sessionId != null && Object.hasOwnProperty.call(message, "sessionId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.sessionId);
                if (message.counter != null && Object.hasOwnProperty.call(message, "counter"))
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.counter);
                if (message.payload != null && Object.hasOwnProperty.call(message, "payload"))
                    writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.payload);
                return writer;
            };

            /**
             * Encodes the specified SecurePacket message, length delimited. Does not implicitly {@link zmk.input_stream.SecurePacket.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.SecurePacket
             * @static
             * @param {zmk.input_stream.ISecurePacket} message SecurePacket message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            SecurePacket.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a SecurePacket message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.SecurePacket
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.SecurePacket} SecurePacket
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            SecurePacket.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.SecurePacket();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.sessionId = reader.uint32();
                            break;
                        }
                    case 2: {
                            message.counter = reader.uint32();
                            break;
                        }
                    case 3: {
                            message.payload = reader.bytes();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a SecurePacket message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.SecurePacket
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.SecurePacket} SecurePacket
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            SecurePacket.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a SecurePacket message.
             * @function verify
             * @memberof zmk.input_stream.SecurePacket
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            SecurePacket.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.sessionId != null && Object.hasOwnProperty.call(message, "sessionId"))
                    if (!$util.isInteger(message.sessionId))
                        return "sessionId: integer expected";
                if (message.counter != null && Object.hasOwnProperty.call(message, "counter"))
                    if (!$util.isInteger(message.counter))
                        return "counter: integer expected";
                if (message.payload != null && Object.hasOwnProperty.call(message, "payload"))
                    if (!(message.payload && typeof message.payload.length === "number" || $util.isString(message.payload)))
                        return "payload: buffer expected";
                return null;
            };

            /**
             * Creates a SecurePacket message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.SecurePacket
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.SecurePacket} SecurePacket
             */
            SecurePacket.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.SecurePacket)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.SecurePacket: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.SecurePacket();
                if (object.sessionId != null)
                    message.sessionId = object.sessionId >>> 0;
                if (object.counter != null)
                    message.counter = object.counter >>> 0;
                if (object.payload != null)
                    if (typeof object.payload === "string")
                        $util.base64.decode(object.payload, message.payload = $util.newBuffer($util.base64.length(object.payload)), 0);
                    else if (object.payload.length >= 0)
                        message.payload = object.payload;
                return message;
            };

            /**
             * Creates a plain object from a SecurePacket message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.SecurePacket
             * @static
             * @param {zmk.input_stream.SecurePacket} message SecurePacket
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            SecurePacket.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.sessionId = 0;
                    object.counter = 0;
                    if (options.bytes === String)
                        object.payload = "";
                    else {
                        object.payload = [];
                        if (options.bytes !== Array)
                            object.payload = $util.newBuffer(object.payload);
                    }
                }
                if (message.sessionId != null && Object.hasOwnProperty.call(message, "sessionId"))
                    object.sessionId = message.sessionId;
                if (message.counter != null && Object.hasOwnProperty.call(message, "counter"))
                    object.counter = message.counter;
                if (message.payload != null && Object.hasOwnProperty.call(message, "payload"))
                    object.payload = options.bytes === String ? $util.base64.encode(message.payload, 0, message.payload.length) : options.bytes === Array ? Array.prototype.slice.call(message.payload) : message.payload;
                return object;
            };

            /**
             * Converts this SecurePacket to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.SecurePacket
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            SecurePacket.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for SecurePacket
             * @function getTypeUrl
             * @memberof zmk.input_stream.SecurePacket
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            SecurePacket.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.SecurePacket";
            };

            return SecurePacket;
        })();

        input_stream.Request = (function() {

            /**
             * Properties of a Request.
             * @memberof zmk.input_stream
             * @interface IRequest
             * @property {zmk.input_stream.IEnableStreamRequest|null} [enableStream] Request enableStream
             * @property {zmk.input_stream.IDisableStreamRequest|null} [disableStream] Request disableStream
             * @property {boolean|null} [getCapabilities] Request getCapabilities
             * @property {zmk.input_stream.ISubscribeRequest|null} [subscribe] Request subscribe
             * @property {boolean|null} [getState] Request getState
             * @property {zmk.input_stream.IRegisterRequest|null} [registerClient] Request registerClient
             * @property {zmk.input_stream.IRevokeRequest|null} [revokeClient] Request revokeClient
             * @property {Uint8Array|null} [handshake] Request handshake
             * @property {zmk.input_stream.ISecurePacket|null} [secure] Request secure
             */

            /**
             * Constructs a new Request.
             * @memberof zmk.input_stream
             * @classdesc Represents a Request.
             * @implements IRequest
             * @constructor
             * @param {zmk.input_stream.IRequest=} [properties] Properties to set
             */
            function Request(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Request enableStream.
             * @member {zmk.input_stream.IEnableStreamRequest|null|undefined} enableStream
             * @memberof zmk.input_stream.Request
             * @instance
             */
            Request.prototype.enableStream = null;

            /**
             * Request disableStream.
             * @member {zmk.input_stream.IDisableStreamRequest|null|undefined} disableStream
             * @memberof zmk.input_stream.Request
             * @instance
             */
            Request.prototype.disableStream = null;

            /**
             * Request getCapabilities.
             * @member {boolean|null|undefined} getCapabilities
             * @memberof zmk.input_stream.Request
             * @instance
             */
            Request.prototype.getCapabilities = null;

            /**
             * Request subscribe.
             * @member {zmk.input_stream.ISubscribeRequest|null|undefined} subscribe
             * @memberof zmk.input_stream.Request
             * @instance
             */
            Request.prototype.subscribe = null;

            /**
             * Request getState.
             * @member {boolean|null|undefined} getState
             * @memberof zmk.input_stream.Request
             * @instance
             */
            Request.prototype.getState = null;

            /**
             * Request registerClient.
             * @member {zmk.input_stream.IRegisterRequest|null|undefined} registerClient
             * @memberof zmk.input_stream.Request
             * @instance
             */
            Request.prototype.registerClient = null;

            /**
             * Request revokeClient.
             * @member {zmk.input_stream.IRevokeRequest|null|undefined} revokeClient
             * @memberof zmk.input_stream.Request
             * @instance
             */
            Request.prototype.revokeClient = null;

            /**
             * Request handshake.
             * @member {Uint8Array|null|undefined} handshake
             * @memberof zmk.input_stream.Request
             * @instance
             */
            Request.prototype.handshake = null;

            /**
             * Request secure.
             * @member {zmk.input_stream.ISecurePacket|null|undefined} secure
             * @memberof zmk.input_stream.Request
             * @instance
             */
            Request.prototype.secure = null;

            // OneOf field names bound to virtual getters and setters
            let $oneOfFields;

            /**
             * Request requestType.
             * @member {"enableStream"|"disableStream"|"getCapabilities"|"subscribe"|"getState"|"registerClient"|"revokeClient"|"handshake"|"secure"|undefined} requestType
             * @memberof zmk.input_stream.Request
             * @instance
             */
            Object.defineProperty(Request.prototype, "requestType", {
                get: $util.oneOfGetter($oneOfFields = ["enableStream", "disableStream", "getCapabilities", "subscribe", "getState", "registerClient", "revokeClient", "handshake", "secure"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new Request instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.Request
             * @static
             * @param {zmk.input_stream.IRequest=} [properties] Properties to set
             * @returns {zmk.input_stream.Request} Request instance
             */
            Request.create = function create(properties) {
                return new Request(properties);
            };

            /**
             * Encodes the specified Request message. Does not implicitly {@link zmk.input_stream.Request.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.Request
             * @static
             * @param {zmk.input_stream.IRequest} message Request message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Request.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.enableStream != null && Object.hasOwnProperty.call(message, "enableStream"))
                    $root.zmk.input_stream.EnableStreamRequest.encode(message.enableStream, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
                if (message.disableStream != null && Object.hasOwnProperty.call(message, "disableStream"))
                    $root.zmk.input_stream.DisableStreamRequest.encode(message.disableStream, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
                if (message.getCapabilities != null && Object.hasOwnProperty.call(message, "getCapabilities"))
                    writer.uint32(/* id 3, wireType 0 =*/24).bool(message.getCapabilities);
                if (message.subscribe != null && Object.hasOwnProperty.call(message, "subscribe"))
                    $root.zmk.input_stream.SubscribeRequest.encode(message.subscribe, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
                if (message.getState != null && Object.hasOwnProperty.call(message, "getState"))
                    writer.uint32(/* id 5, wireType 0 =*/40).bool(message.getState);
                if (message.registerClient != null && Object.hasOwnProperty.call(message, "registerClient"))
                    $root.zmk.input_stream.RegisterRequest.encode(message.registerClient, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
                if (message.revokeClient != null && Object.hasOwnProperty.call(message, "revokeClient"))
                    $root.zmk.input_stream.RevokeRequest.encode(message.revokeClient, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
                if (message.handshake != null && Object.hasOwnProperty.call(message, "handshake"))
                    writer.uint32(/* id 8, wireType 2 =*/66).bytes(message.handshake);
                if (message.secure != null && Object.hasOwnProperty.call(message, "secure"))
                    $root.zmk.input_stream.SecurePacket.encode(message.secure, writer.uint32(/* id 9, wireType 2 =*/74).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified Request message, length delimited. Does not implicitly {@link zmk.input_stream.Request.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.Request
             * @static
             * @param {zmk.input_stream.IRequest} message Request message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Request.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Request message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.Request
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.Request} Request
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Request.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.Request();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.enableStream = $root.zmk.input_stream.EnableStreamRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 2: {
                            message.disableStream = $root.zmk.input_stream.DisableStreamRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 3: {
                            message.getCapabilities = reader.bool();
                            break;
                        }
                    case 4: {
                            message.subscribe = $root.zmk.input_stream.SubscribeRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 5: {
                            message.getState = reader.bool();
                            break;
                        }
                    case 6: {
                            message.registerClient = $root.zmk.input_stream.RegisterRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 7: {
                            message.revokeClient = $root.zmk.input_stream.RevokeRequest.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 8: {
                            message.handshake = reader.bytes();
                            break;
                        }
                    case 9: {
                            message.secure = $root.zmk.input_stream.SecurePacket.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a Request message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.Request
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.Request} Request
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Request.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Request message.
             * @function verify
             * @memberof zmk.input_stream.Request
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Request.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                let properties = {};
                if (message.enableStream != null && Object.hasOwnProperty.call(message, "enableStream")) {
                    properties.requestType = 1;
                    {
                        let error = $root.zmk.input_stream.EnableStreamRequest.verify(message.enableStream, long + 1);
                        if (error)
                            return "enableStream." + error;
                    }
                }
                if (message.disableStream != null && Object.hasOwnProperty.call(message, "disableStream")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.zmk.input_stream.DisableStreamRequest.verify(message.disableStream, long + 1);
                        if (error)
                            return "disableStream." + error;
                    }
                }
                if (message.getCapabilities != null && Object.hasOwnProperty.call(message, "getCapabilities")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    if (typeof message.getCapabilities !== "boolean")
                        return "getCapabilities: boolean expected";
                }
                if (message.subscribe != null && Object.hasOwnProperty.call(message, "subscribe")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.zmk.input_stream.SubscribeRequest.verify(message.subscribe, long + 1);
                        if (error)
                            return "subscribe." + error;
                    }
                }
                if (message.getState != null && Object.hasOwnProperty.call(message, "getState")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    if (typeof message.getState !== "boolean")
                        return "getState: boolean expected";
                }
                if (message.registerClient != null && Object.hasOwnProperty.call(message, "registerClient")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.zmk.input_stream.RegisterRequest.verify(message.registerClient, long + 1);
                        if (error)
                            return "registerClient." + error;
                    }
                }
                if (message.revokeClient != null && Object.hasOwnProperty.call(message, "revokeClient")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.zmk.input_stream.RevokeRequest.verify(message.revokeClient, long + 1);
                        if (error)
                            return "revokeClient." + error;
                    }
                }
                if (message.handshake != null && Object.hasOwnProperty.call(message, "handshake")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    if (!(message.handshake && typeof message.handshake.length === "number" || $util.isString(message.handshake)))
                        return "handshake: buffer expected";
                }
                if (message.secure != null && Object.hasOwnProperty.call(message, "secure")) {
                    if (properties.requestType === 1)
                        return "requestType: multiple values";
                    properties.requestType = 1;
                    {
                        let error = $root.zmk.input_stream.SecurePacket.verify(message.secure, long + 1);
                        if (error)
                            return "secure." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a Request message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.Request
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.Request} Request
             */
            Request.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.Request)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.Request: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.Request();
                if (object.enableStream != null) {
                    if (!$util.isObject(object.enableStream))
                        throw TypeError(".zmk.input_stream.Request.enableStream: object expected");
                    message.enableStream = $root.zmk.input_stream.EnableStreamRequest.fromObject(object.enableStream, long + 1);
                }
                if (object.disableStream != null) {
                    if (!$util.isObject(object.disableStream))
                        throw TypeError(".zmk.input_stream.Request.disableStream: object expected");
                    message.disableStream = $root.zmk.input_stream.DisableStreamRequest.fromObject(object.disableStream, long + 1);
                }
                if (object.getCapabilities != null)
                    message.getCapabilities = Boolean(object.getCapabilities);
                if (object.subscribe != null) {
                    if (!$util.isObject(object.subscribe))
                        throw TypeError(".zmk.input_stream.Request.subscribe: object expected");
                    message.subscribe = $root.zmk.input_stream.SubscribeRequest.fromObject(object.subscribe, long + 1);
                }
                if (object.getState != null)
                    message.getState = Boolean(object.getState);
                if (object.registerClient != null) {
                    if (!$util.isObject(object.registerClient))
                        throw TypeError(".zmk.input_stream.Request.registerClient: object expected");
                    message.registerClient = $root.zmk.input_stream.RegisterRequest.fromObject(object.registerClient, long + 1);
                }
                if (object.revokeClient != null) {
                    if (!$util.isObject(object.revokeClient))
                        throw TypeError(".zmk.input_stream.Request.revokeClient: object expected");
                    message.revokeClient = $root.zmk.input_stream.RevokeRequest.fromObject(object.revokeClient, long + 1);
                }
                if (object.handshake != null)
                    if (typeof object.handshake === "string")
                        $util.base64.decode(object.handshake, message.handshake = $util.newBuffer($util.base64.length(object.handshake)), 0);
                    else if (object.handshake.length >= 0)
                        message.handshake = object.handshake;
                if (object.secure != null) {
                    if (!$util.isObject(object.secure))
                        throw TypeError(".zmk.input_stream.Request.secure: object expected");
                    message.secure = $root.zmk.input_stream.SecurePacket.fromObject(object.secure, long + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from a Request message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.Request
             * @static
             * @param {zmk.input_stream.Request} message Request
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Request.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (message.enableStream != null && Object.hasOwnProperty.call(message, "enableStream")) {
                    object.enableStream = $root.zmk.input_stream.EnableStreamRequest.toObject(message.enableStream, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "enableStream";
                }
                if (message.disableStream != null && Object.hasOwnProperty.call(message, "disableStream")) {
                    object.disableStream = $root.zmk.input_stream.DisableStreamRequest.toObject(message.disableStream, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "disableStream";
                }
                if (message.getCapabilities != null && Object.hasOwnProperty.call(message, "getCapabilities")) {
                    object.getCapabilities = message.getCapabilities;
                    if (options.oneofs)
                        object.requestType = "getCapabilities";
                }
                if (message.subscribe != null && Object.hasOwnProperty.call(message, "subscribe")) {
                    object.subscribe = $root.zmk.input_stream.SubscribeRequest.toObject(message.subscribe, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "subscribe";
                }
                if (message.getState != null && Object.hasOwnProperty.call(message, "getState")) {
                    object.getState = message.getState;
                    if (options.oneofs)
                        object.requestType = "getState";
                }
                if (message.registerClient != null && Object.hasOwnProperty.call(message, "registerClient")) {
                    object.registerClient = $root.zmk.input_stream.RegisterRequest.toObject(message.registerClient, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "registerClient";
                }
                if (message.revokeClient != null && Object.hasOwnProperty.call(message, "revokeClient")) {
                    object.revokeClient = $root.zmk.input_stream.RevokeRequest.toObject(message.revokeClient, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "revokeClient";
                }
                if (message.handshake != null && Object.hasOwnProperty.call(message, "handshake")) {
                    object.handshake = options.bytes === String ? $util.base64.encode(message.handshake, 0, message.handshake.length) : options.bytes === Array ? Array.prototype.slice.call(message.handshake) : message.handshake;
                    if (options.oneofs)
                        object.requestType = "handshake";
                }
                if (message.secure != null && Object.hasOwnProperty.call(message, "secure")) {
                    object.secure = $root.zmk.input_stream.SecurePacket.toObject(message.secure, options, q + 1);
                    if (options.oneofs)
                        object.requestType = "secure";
                }
                return object;
            };

            /**
             * Converts this Request to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.Request
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Request.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for Request
             * @function getTypeUrl
             * @memberof zmk.input_stream.Request
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            Request.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.Request";
            };

            return Request;
        })();

        input_stream.ErrorResponse = (function() {

            /**
             * Properties of an ErrorResponse.
             * @memberof zmk.input_stream
             * @interface IErrorResponse
             * @property {string|null} [message] ErrorResponse message
             */

            /**
             * Constructs a new ErrorResponse.
             * @memberof zmk.input_stream
             * @classdesc Represents an ErrorResponse.
             * @implements IErrorResponse
             * @constructor
             * @param {zmk.input_stream.IErrorResponse=} [properties] Properties to set
             */
            function ErrorResponse(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * ErrorResponse message.
             * @member {string} message
             * @memberof zmk.input_stream.ErrorResponse
             * @instance
             */
            ErrorResponse.prototype.message = "";

            /**
             * Creates a new ErrorResponse instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.ErrorResponse
             * @static
             * @param {zmk.input_stream.IErrorResponse=} [properties] Properties to set
             * @returns {zmk.input_stream.ErrorResponse} ErrorResponse instance
             */
            ErrorResponse.create = function create(properties) {
                return new ErrorResponse(properties);
            };

            /**
             * Encodes the specified ErrorResponse message. Does not implicitly {@link zmk.input_stream.ErrorResponse.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.ErrorResponse
             * @static
             * @param {zmk.input_stream.IErrorResponse} message ErrorResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ErrorResponse.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                    writer.uint32(/* id 1, wireType 2 =*/10).string(message.message);
                return writer;
            };

            /**
             * Encodes the specified ErrorResponse message, length delimited. Does not implicitly {@link zmk.input_stream.ErrorResponse.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.ErrorResponse
             * @static
             * @param {zmk.input_stream.IErrorResponse} message ErrorResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            ErrorResponse.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes an ErrorResponse message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.ErrorResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.ErrorResponse} ErrorResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ErrorResponse.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.ErrorResponse();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.message = reader.string();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes an ErrorResponse message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.ErrorResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.ErrorResponse} ErrorResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            ErrorResponse.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies an ErrorResponse message.
             * @function verify
             * @memberof zmk.input_stream.ErrorResponse
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            ErrorResponse.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                    if (!$util.isString(message.message))
                        return "message: string expected";
                return null;
            };

            /**
             * Creates an ErrorResponse message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.ErrorResponse
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.ErrorResponse} ErrorResponse
             */
            ErrorResponse.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.ErrorResponse)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.ErrorResponse: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.ErrorResponse();
                if (object.message != null)
                    message.message = String(object.message);
                return message;
            };

            /**
             * Creates a plain object from an ErrorResponse message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.ErrorResponse
             * @static
             * @param {zmk.input_stream.ErrorResponse} message ErrorResponse
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            ErrorResponse.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults)
                    object.message = "";
                if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                    object.message = message.message;
                return object;
            };

            /**
             * Converts this ErrorResponse to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.ErrorResponse
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            ErrorResponse.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for ErrorResponse
             * @function getTypeUrl
             * @memberof zmk.input_stream.ErrorResponse
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            ErrorResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.ErrorResponse";
            };

            return ErrorResponse;
        })();

        input_stream.OkResponse = (function() {

            /**
             * Properties of an OkResponse.
             * @memberof zmk.input_stream
             * @interface IOkResponse
             */

            /**
             * Constructs a new OkResponse.
             * @memberof zmk.input_stream
             * @classdesc Represents an OkResponse.
             * @implements IOkResponse
             * @constructor
             * @param {zmk.input_stream.IOkResponse=} [properties] Properties to set
             */
            function OkResponse(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Creates a new OkResponse instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.OkResponse
             * @static
             * @param {zmk.input_stream.IOkResponse=} [properties] Properties to set
             * @returns {zmk.input_stream.OkResponse} OkResponse instance
             */
            OkResponse.create = function create(properties) {
                return new OkResponse(properties);
            };

            /**
             * Encodes the specified OkResponse message. Does not implicitly {@link zmk.input_stream.OkResponse.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.OkResponse
             * @static
             * @param {zmk.input_stream.IOkResponse} message OkResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            OkResponse.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                return writer;
            };

            /**
             * Encodes the specified OkResponse message, length delimited. Does not implicitly {@link zmk.input_stream.OkResponse.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.OkResponse
             * @static
             * @param {zmk.input_stream.IOkResponse} message OkResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            OkResponse.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes an OkResponse message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.OkResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.OkResponse} OkResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            OkResponse.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.OkResponse();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes an OkResponse message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.OkResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.OkResponse} OkResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            OkResponse.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies an OkResponse message.
             * @function verify
             * @memberof zmk.input_stream.OkResponse
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            OkResponse.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                return null;
            };

            /**
             * Creates an OkResponse message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.OkResponse
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.OkResponse} OkResponse
             */
            OkResponse.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.OkResponse)
                    return object;
                return new $root.zmk.input_stream.OkResponse();
            };

            /**
             * Creates a plain object from an OkResponse message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.OkResponse
             * @static
             * @param {zmk.input_stream.OkResponse} message OkResponse
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            OkResponse.toObject = function toObject() {
                return {};
            };

            /**
             * Converts this OkResponse to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.OkResponse
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            OkResponse.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for OkResponse
             * @function getTypeUrl
             * @memberof zmk.input_stream.OkResponse
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            OkResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.OkResponse";
            };

            return OkResponse;
        })();

        input_stream.Capabilities = (function() {

            /**
             * Properties of a Capabilities.
             * @memberof zmk.input_stream
             * @interface ICapabilities
             * @property {number|null} [version] Capabilities version
             * @property {boolean|null} [secureRequired] Capabilities secureRequired
             * @property {number|null} [features] Capabilities features
             * @property {number|null} [maxClients] Capabilities maxClients
             * @property {string|null} [noiseProtocol] Capabilities noiseProtocol
             */

            /**
             * Constructs a new Capabilities.
             * @memberof zmk.input_stream
             * @classdesc Represents a Capabilities.
             * @implements ICapabilities
             * @constructor
             * @param {zmk.input_stream.ICapabilities=} [properties] Properties to set
             */
            function Capabilities(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Capabilities version.
             * @member {number} version
             * @memberof zmk.input_stream.Capabilities
             * @instance
             */
            Capabilities.prototype.version = 0;

            /**
             * Capabilities secureRequired.
             * @member {boolean} secureRequired
             * @memberof zmk.input_stream.Capabilities
             * @instance
             */
            Capabilities.prototype.secureRequired = false;

            /**
             * Capabilities features.
             * @member {number} features
             * @memberof zmk.input_stream.Capabilities
             * @instance
             */
            Capabilities.prototype.features = 0;

            /**
             * Capabilities maxClients.
             * @member {number} maxClients
             * @memberof zmk.input_stream.Capabilities
             * @instance
             */
            Capabilities.prototype.maxClients = 0;

            /**
             * Capabilities noiseProtocol.
             * @member {string} noiseProtocol
             * @memberof zmk.input_stream.Capabilities
             * @instance
             */
            Capabilities.prototype.noiseProtocol = "";

            /**
             * Creates a new Capabilities instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.Capabilities
             * @static
             * @param {zmk.input_stream.ICapabilities=} [properties] Properties to set
             * @returns {zmk.input_stream.Capabilities} Capabilities instance
             */
            Capabilities.create = function create(properties) {
                return new Capabilities(properties);
            };

            /**
             * Encodes the specified Capabilities message. Does not implicitly {@link zmk.input_stream.Capabilities.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.Capabilities
             * @static
             * @param {zmk.input_stream.ICapabilities} message Capabilities message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Capabilities.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.version);
                if (message.secureRequired != null && Object.hasOwnProperty.call(message, "secureRequired"))
                    writer.uint32(/* id 2, wireType 0 =*/16).bool(message.secureRequired);
                if (message.features != null && Object.hasOwnProperty.call(message, "features"))
                    writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.features);
                if (message.maxClients != null && Object.hasOwnProperty.call(message, "maxClients"))
                    writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.maxClients);
                if (message.noiseProtocol != null && Object.hasOwnProperty.call(message, "noiseProtocol"))
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.noiseProtocol);
                return writer;
            };

            /**
             * Encodes the specified Capabilities message, length delimited. Does not implicitly {@link zmk.input_stream.Capabilities.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.Capabilities
             * @static
             * @param {zmk.input_stream.ICapabilities} message Capabilities message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Capabilities.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Capabilities message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.Capabilities
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.Capabilities} Capabilities
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Capabilities.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.Capabilities();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.version = reader.uint32();
                            break;
                        }
                    case 2: {
                            message.secureRequired = reader.bool();
                            break;
                        }
                    case 3: {
                            message.features = reader.uint32();
                            break;
                        }
                    case 4: {
                            message.maxClients = reader.uint32();
                            break;
                        }
                    case 5: {
                            message.noiseProtocol = reader.string();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a Capabilities message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.Capabilities
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.Capabilities} Capabilities
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Capabilities.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Capabilities message.
             * @function verify
             * @memberof zmk.input_stream.Capabilities
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Capabilities.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                    if (!$util.isInteger(message.version))
                        return "version: integer expected";
                if (message.secureRequired != null && Object.hasOwnProperty.call(message, "secureRequired"))
                    if (typeof message.secureRequired !== "boolean")
                        return "secureRequired: boolean expected";
                if (message.features != null && Object.hasOwnProperty.call(message, "features"))
                    if (!$util.isInteger(message.features))
                        return "features: integer expected";
                if (message.maxClients != null && Object.hasOwnProperty.call(message, "maxClients"))
                    if (!$util.isInteger(message.maxClients))
                        return "maxClients: integer expected";
                if (message.noiseProtocol != null && Object.hasOwnProperty.call(message, "noiseProtocol"))
                    if (!$util.isString(message.noiseProtocol))
                        return "noiseProtocol: string expected";
                return null;
            };

            /**
             * Creates a Capabilities message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.Capabilities
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.Capabilities} Capabilities
             */
            Capabilities.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.Capabilities)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.Capabilities: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.Capabilities();
                if (object.version != null)
                    message.version = object.version >>> 0;
                if (object.secureRequired != null)
                    message.secureRequired = Boolean(object.secureRequired);
                if (object.features != null)
                    message.features = object.features >>> 0;
                if (object.maxClients != null)
                    message.maxClients = object.maxClients >>> 0;
                if (object.noiseProtocol != null)
                    message.noiseProtocol = String(object.noiseProtocol);
                return message;
            };

            /**
             * Creates a plain object from a Capabilities message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.Capabilities
             * @static
             * @param {zmk.input_stream.Capabilities} message Capabilities
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Capabilities.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.version = 0;
                    object.secureRequired = false;
                    object.features = 0;
                    object.maxClients = 0;
                    object.noiseProtocol = "";
                }
                if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                    object.version = message.version;
                if (message.secureRequired != null && Object.hasOwnProperty.call(message, "secureRequired"))
                    object.secureRequired = message.secureRequired;
                if (message.features != null && Object.hasOwnProperty.call(message, "features"))
                    object.features = message.features;
                if (message.maxClients != null && Object.hasOwnProperty.call(message, "maxClients"))
                    object.maxClients = message.maxClients;
                if (message.noiseProtocol != null && Object.hasOwnProperty.call(message, "noiseProtocol"))
                    object.noiseProtocol = message.noiseProtocol;
                return object;
            };

            /**
             * Converts this Capabilities to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.Capabilities
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Capabilities.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for Capabilities
             * @function getTypeUrl
             * @memberof zmk.input_stream.Capabilities
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            Capabilities.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.Capabilities";
            };

            return Capabilities;
        })();

        input_stream.Registration = (function() {

            /**
             * Properties of a Registration.
             * @memberof zmk.input_stream
             * @interface IRegistration
             * @property {Uint8Array|null} [devicePublicKey] Registration devicePublicKey
             */

            /**
             * Constructs a new Registration.
             * @memberof zmk.input_stream
             * @classdesc Represents a Registration.
             * @implements IRegistration
             * @constructor
             * @param {zmk.input_stream.IRegistration=} [properties] Properties to set
             */
            function Registration(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Registration devicePublicKey.
             * @member {Uint8Array} devicePublicKey
             * @memberof zmk.input_stream.Registration
             * @instance
             */
            Registration.prototype.devicePublicKey = $util.newBuffer([]);

            /**
             * Creates a new Registration instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.Registration
             * @static
             * @param {zmk.input_stream.IRegistration=} [properties] Properties to set
             * @returns {zmk.input_stream.Registration} Registration instance
             */
            Registration.create = function create(properties) {
                return new Registration(properties);
            };

            /**
             * Encodes the specified Registration message. Does not implicitly {@link zmk.input_stream.Registration.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.Registration
             * @static
             * @param {zmk.input_stream.IRegistration} message Registration message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Registration.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.devicePublicKey != null && Object.hasOwnProperty.call(message, "devicePublicKey"))
                    writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.devicePublicKey);
                return writer;
            };

            /**
             * Encodes the specified Registration message, length delimited. Does not implicitly {@link zmk.input_stream.Registration.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.Registration
             * @static
             * @param {zmk.input_stream.IRegistration} message Registration message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Registration.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Registration message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.Registration
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.Registration} Registration
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Registration.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.Registration();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.devicePublicKey = reader.bytes();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a Registration message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.Registration
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.Registration} Registration
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Registration.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Registration message.
             * @function verify
             * @memberof zmk.input_stream.Registration
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Registration.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.devicePublicKey != null && Object.hasOwnProperty.call(message, "devicePublicKey"))
                    if (!(message.devicePublicKey && typeof message.devicePublicKey.length === "number" || $util.isString(message.devicePublicKey)))
                        return "devicePublicKey: buffer expected";
                return null;
            };

            /**
             * Creates a Registration message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.Registration
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.Registration} Registration
             */
            Registration.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.Registration)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.Registration: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.Registration();
                if (object.devicePublicKey != null)
                    if (typeof object.devicePublicKey === "string")
                        $util.base64.decode(object.devicePublicKey, message.devicePublicKey = $util.newBuffer($util.base64.length(object.devicePublicKey)), 0);
                    else if (object.devicePublicKey.length >= 0)
                        message.devicePublicKey = object.devicePublicKey;
                return message;
            };

            /**
             * Creates a plain object from a Registration message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.Registration
             * @static
             * @param {zmk.input_stream.Registration} message Registration
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Registration.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults)
                    if (options.bytes === String)
                        object.devicePublicKey = "";
                    else {
                        object.devicePublicKey = [];
                        if (options.bytes !== Array)
                            object.devicePublicKey = $util.newBuffer(object.devicePublicKey);
                    }
                if (message.devicePublicKey != null && Object.hasOwnProperty.call(message, "devicePublicKey"))
                    object.devicePublicKey = options.bytes === String ? $util.base64.encode(message.devicePublicKey, 0, message.devicePublicKey.length) : options.bytes === Array ? Array.prototype.slice.call(message.devicePublicKey) : message.devicePublicKey;
                return object;
            };

            /**
             * Converts this Registration to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.Registration
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Registration.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for Registration
             * @function getTypeUrl
             * @memberof zmk.input_stream.Registration
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            Registration.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.Registration";
            };

            return Registration;
        })();

        input_stream.HandshakeResponse = (function() {

            /**
             * Properties of a HandshakeResponse.
             * @memberof zmk.input_stream
             * @interface IHandshakeResponse
             * @property {number|null} [sessionId] HandshakeResponse sessionId
             * @property {Uint8Array|null} [payload] HandshakeResponse payload
             */

            /**
             * Constructs a new HandshakeResponse.
             * @memberof zmk.input_stream
             * @classdesc Represents a HandshakeResponse.
             * @implements IHandshakeResponse
             * @constructor
             * @param {zmk.input_stream.IHandshakeResponse=} [properties] Properties to set
             */
            function HandshakeResponse(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * HandshakeResponse sessionId.
             * @member {number} sessionId
             * @memberof zmk.input_stream.HandshakeResponse
             * @instance
             */
            HandshakeResponse.prototype.sessionId = 0;

            /**
             * HandshakeResponse payload.
             * @member {Uint8Array} payload
             * @memberof zmk.input_stream.HandshakeResponse
             * @instance
             */
            HandshakeResponse.prototype.payload = $util.newBuffer([]);

            /**
             * Creates a new HandshakeResponse instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.HandshakeResponse
             * @static
             * @param {zmk.input_stream.IHandshakeResponse=} [properties] Properties to set
             * @returns {zmk.input_stream.HandshakeResponse} HandshakeResponse instance
             */
            HandshakeResponse.create = function create(properties) {
                return new HandshakeResponse(properties);
            };

            /**
             * Encodes the specified HandshakeResponse message. Does not implicitly {@link zmk.input_stream.HandshakeResponse.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.HandshakeResponse
             * @static
             * @param {zmk.input_stream.IHandshakeResponse} message HandshakeResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            HandshakeResponse.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.sessionId != null && Object.hasOwnProperty.call(message, "sessionId"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.sessionId);
                if (message.payload != null && Object.hasOwnProperty.call(message, "payload"))
                    writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.payload);
                return writer;
            };

            /**
             * Encodes the specified HandshakeResponse message, length delimited. Does not implicitly {@link zmk.input_stream.HandshakeResponse.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.HandshakeResponse
             * @static
             * @param {zmk.input_stream.IHandshakeResponse} message HandshakeResponse message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            HandshakeResponse.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a HandshakeResponse message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.HandshakeResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.HandshakeResponse} HandshakeResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            HandshakeResponse.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.HandshakeResponse();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.sessionId = reader.uint32();
                            break;
                        }
                    case 2: {
                            message.payload = reader.bytes();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a HandshakeResponse message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.HandshakeResponse
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.HandshakeResponse} HandshakeResponse
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            HandshakeResponse.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a HandshakeResponse message.
             * @function verify
             * @memberof zmk.input_stream.HandshakeResponse
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            HandshakeResponse.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.sessionId != null && Object.hasOwnProperty.call(message, "sessionId"))
                    if (!$util.isInteger(message.sessionId))
                        return "sessionId: integer expected";
                if (message.payload != null && Object.hasOwnProperty.call(message, "payload"))
                    if (!(message.payload && typeof message.payload.length === "number" || $util.isString(message.payload)))
                        return "payload: buffer expected";
                return null;
            };

            /**
             * Creates a HandshakeResponse message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.HandshakeResponse
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.HandshakeResponse} HandshakeResponse
             */
            HandshakeResponse.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.HandshakeResponse)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.HandshakeResponse: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.HandshakeResponse();
                if (object.sessionId != null)
                    message.sessionId = object.sessionId >>> 0;
                if (object.payload != null)
                    if (typeof object.payload === "string")
                        $util.base64.decode(object.payload, message.payload = $util.newBuffer($util.base64.length(object.payload)), 0);
                    else if (object.payload.length >= 0)
                        message.payload = object.payload;
                return message;
            };

            /**
             * Creates a plain object from a HandshakeResponse message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.HandshakeResponse
             * @static
             * @param {zmk.input_stream.HandshakeResponse} message HandshakeResponse
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            HandshakeResponse.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.sessionId = 0;
                    if (options.bytes === String)
                        object.payload = "";
                    else {
                        object.payload = [];
                        if (options.bytes !== Array)
                            object.payload = $util.newBuffer(object.payload);
                    }
                }
                if (message.sessionId != null && Object.hasOwnProperty.call(message, "sessionId"))
                    object.sessionId = message.sessionId;
                if (message.payload != null && Object.hasOwnProperty.call(message, "payload"))
                    object.payload = options.bytes === String ? $util.base64.encode(message.payload, 0, message.payload.length) : options.bytes === Array ? Array.prototype.slice.call(message.payload) : message.payload;
                return object;
            };

            /**
             * Converts this HandshakeResponse to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.HandshakeResponse
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            HandshakeResponse.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for HandshakeResponse
             * @function getTypeUrl
             * @memberof zmk.input_stream.HandshakeResponse
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            HandshakeResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.HandshakeResponse";
            };

            return HandshakeResponse;
        })();

        input_stream.State = (function() {

            /**
             * Properties of a State.
             * @memberof zmk.input_stream
             * @interface IState
             * @property {Array.<number>|null} [activeLayerIds] State activeLayerIds
             * @property {number|null} [defaultLayerId] State defaultLayerId
             * @property {Array.<number>|null} [layerOrder] State layerOrder
             * @property {Uint8Array|null} [pressed] State pressed
             * @property {number|null} [keyCount] State keyCount
             * @property {number|null} [sequence] State sequence
             * @property {number|null} [epoch] State epoch
             */

            /**
             * Constructs a new State.
             * @memberof zmk.input_stream
             * @classdesc Represents a State.
             * @implements IState
             * @constructor
             * @param {zmk.input_stream.IState=} [properties] Properties to set
             */
            function State(properties) {
                this.activeLayerIds = [];
                this.layerOrder = [];
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * State activeLayerIds.
             * @member {Array.<number>} activeLayerIds
             * @memberof zmk.input_stream.State
             * @instance
             */
            State.prototype.activeLayerIds = $util.emptyArray;

            /**
             * State defaultLayerId.
             * @member {number} defaultLayerId
             * @memberof zmk.input_stream.State
             * @instance
             */
            State.prototype.defaultLayerId = 0;

            /**
             * State layerOrder.
             * @member {Array.<number>} layerOrder
             * @memberof zmk.input_stream.State
             * @instance
             */
            State.prototype.layerOrder = $util.emptyArray;

            /**
             * State pressed.
             * @member {Uint8Array} pressed
             * @memberof zmk.input_stream.State
             * @instance
             */
            State.prototype.pressed = $util.newBuffer([]);

            /**
             * State keyCount.
             * @member {number} keyCount
             * @memberof zmk.input_stream.State
             * @instance
             */
            State.prototype.keyCount = 0;

            /**
             * State sequence.
             * @member {number} sequence
             * @memberof zmk.input_stream.State
             * @instance
             */
            State.prototype.sequence = 0;

            /**
             * State epoch.
             * @member {number} epoch
             * @memberof zmk.input_stream.State
             * @instance
             */
            State.prototype.epoch = 0;

            /**
             * Creates a new State instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.State
             * @static
             * @param {zmk.input_stream.IState=} [properties] Properties to set
             * @returns {zmk.input_stream.State} State instance
             */
            State.create = function create(properties) {
                return new State(properties);
            };

            /**
             * Encodes the specified State message. Does not implicitly {@link zmk.input_stream.State.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.State
             * @static
             * @param {zmk.input_stream.IState} message State message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            State.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.activeLayerIds != null && message.activeLayerIds.length) {
                    writer.uint32(/* id 1, wireType 2 =*/10).fork();
                    for (let i = 0; i < message.activeLayerIds.length; ++i)
                        writer.uint32(message.activeLayerIds[i]);
                    writer.ldelim();
                }
                if (message.defaultLayerId != null && Object.hasOwnProperty.call(message, "defaultLayerId"))
                    writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.defaultLayerId);
                if (message.layerOrder != null && message.layerOrder.length) {
                    writer.uint32(/* id 3, wireType 2 =*/26).fork();
                    for (let i = 0; i < message.layerOrder.length; ++i)
                        writer.uint32(message.layerOrder[i]);
                    writer.ldelim();
                }
                if (message.pressed != null && Object.hasOwnProperty.call(message, "pressed"))
                    writer.uint32(/* id 4, wireType 2 =*/34).bytes(message.pressed);
                if (message.keyCount != null && Object.hasOwnProperty.call(message, "keyCount"))
                    writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.keyCount);
                if (message.sequence != null && Object.hasOwnProperty.call(message, "sequence"))
                    writer.uint32(/* id 6, wireType 0 =*/48).uint32(message.sequence);
                if (message.epoch != null && Object.hasOwnProperty.call(message, "epoch"))
                    writer.uint32(/* id 7, wireType 0 =*/56).uint32(message.epoch);
                return writer;
            };

            /**
             * Encodes the specified State message, length delimited. Does not implicitly {@link zmk.input_stream.State.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.State
             * @static
             * @param {zmk.input_stream.IState} message State message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            State.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a State message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.State
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.State} State
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            State.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.State();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            if (!(message.activeLayerIds && message.activeLayerIds.length))
                                message.activeLayerIds = [];
                            if ((tag & 7) === 2) {
                                let end2 = reader.uint32() + reader.pos;
                                if (end2 > reader.len)
                                    throw RangeError("index out of range");
                                reader.len = end2;
                                while (reader.pos < end2)
                                    message.activeLayerIds.push(reader.uint32());
                                if (reader.pos !== end2)
                                    throw RangeError("index out of range");
                                reader.len = end;
                            } else
                                message.activeLayerIds.push(reader.uint32());
                            break;
                        }
                    case 2: {
                            message.defaultLayerId = reader.uint32();
                            break;
                        }
                    case 3: {
                            if (!(message.layerOrder && message.layerOrder.length))
                                message.layerOrder = [];
                            if ((tag & 7) === 2) {
                                let end2 = reader.uint32() + reader.pos;
                                if (end2 > reader.len)
                                    throw RangeError("index out of range");
                                reader.len = end2;
                                while (reader.pos < end2)
                                    message.layerOrder.push(reader.uint32());
                                if (reader.pos !== end2)
                                    throw RangeError("index out of range");
                                reader.len = end;
                            } else
                                message.layerOrder.push(reader.uint32());
                            break;
                        }
                    case 4: {
                            message.pressed = reader.bytes();
                            break;
                        }
                    case 5: {
                            message.keyCount = reader.uint32();
                            break;
                        }
                    case 6: {
                            message.sequence = reader.uint32();
                            break;
                        }
                    case 7: {
                            message.epoch = reader.uint32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a State message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.State
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.State} State
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            State.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a State message.
             * @function verify
             * @memberof zmk.input_stream.State
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            State.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.activeLayerIds != null && Object.hasOwnProperty.call(message, "activeLayerIds")) {
                    if (!Array.isArray(message.activeLayerIds))
                        return "activeLayerIds: array expected";
                    for (let i = 0; i < message.activeLayerIds.length; ++i)
                        if (!$util.isInteger(message.activeLayerIds[i]))
                            return "activeLayerIds: integer[] expected";
                }
                if (message.defaultLayerId != null && Object.hasOwnProperty.call(message, "defaultLayerId"))
                    if (!$util.isInteger(message.defaultLayerId))
                        return "defaultLayerId: integer expected";
                if (message.layerOrder != null && Object.hasOwnProperty.call(message, "layerOrder")) {
                    if (!Array.isArray(message.layerOrder))
                        return "layerOrder: array expected";
                    for (let i = 0; i < message.layerOrder.length; ++i)
                        if (!$util.isInteger(message.layerOrder[i]))
                            return "layerOrder: integer[] expected";
                }
                if (message.pressed != null && Object.hasOwnProperty.call(message, "pressed"))
                    if (!(message.pressed && typeof message.pressed.length === "number" || $util.isString(message.pressed)))
                        return "pressed: buffer expected";
                if (message.keyCount != null && Object.hasOwnProperty.call(message, "keyCount"))
                    if (!$util.isInteger(message.keyCount))
                        return "keyCount: integer expected";
                if (message.sequence != null && Object.hasOwnProperty.call(message, "sequence"))
                    if (!$util.isInteger(message.sequence))
                        return "sequence: integer expected";
                if (message.epoch != null && Object.hasOwnProperty.call(message, "epoch"))
                    if (!$util.isInteger(message.epoch))
                        return "epoch: integer expected";
                return null;
            };

            /**
             * Creates a State message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.State
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.State} State
             */
            State.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.State)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.State: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.State();
                if (object.activeLayerIds) {
                    if (!Array.isArray(object.activeLayerIds))
                        throw TypeError(".zmk.input_stream.State.activeLayerIds: array expected");
                    message.activeLayerIds = [];
                    for (let i = 0; i < object.activeLayerIds.length; ++i)
                        message.activeLayerIds[i] = object.activeLayerIds[i] >>> 0;
                }
                if (object.defaultLayerId != null)
                    message.defaultLayerId = object.defaultLayerId >>> 0;
                if (object.layerOrder) {
                    if (!Array.isArray(object.layerOrder))
                        throw TypeError(".zmk.input_stream.State.layerOrder: array expected");
                    message.layerOrder = [];
                    for (let i = 0; i < object.layerOrder.length; ++i)
                        message.layerOrder[i] = object.layerOrder[i] >>> 0;
                }
                if (object.pressed != null)
                    if (typeof object.pressed === "string")
                        $util.base64.decode(object.pressed, message.pressed = $util.newBuffer($util.base64.length(object.pressed)), 0);
                    else if (object.pressed.length >= 0)
                        message.pressed = object.pressed;
                if (object.keyCount != null)
                    message.keyCount = object.keyCount >>> 0;
                if (object.sequence != null)
                    message.sequence = object.sequence >>> 0;
                if (object.epoch != null)
                    message.epoch = object.epoch >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a State message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.State
             * @static
             * @param {zmk.input_stream.State} message State
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            State.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.arrays || options.defaults) {
                    object.activeLayerIds = [];
                    object.layerOrder = [];
                }
                if (options.defaults) {
                    object.defaultLayerId = 0;
                    if (options.bytes === String)
                        object.pressed = "";
                    else {
                        object.pressed = [];
                        if (options.bytes !== Array)
                            object.pressed = $util.newBuffer(object.pressed);
                    }
                    object.keyCount = 0;
                    object.sequence = 0;
                    object.epoch = 0;
                }
                if (message.activeLayerIds && message.activeLayerIds.length) {
                    object.activeLayerIds = [];
                    for (let j = 0; j < message.activeLayerIds.length; ++j)
                        object.activeLayerIds[j] = message.activeLayerIds[j];
                }
                if (message.defaultLayerId != null && Object.hasOwnProperty.call(message, "defaultLayerId"))
                    object.defaultLayerId = message.defaultLayerId;
                if (message.layerOrder && message.layerOrder.length) {
                    object.layerOrder = [];
                    for (let j = 0; j < message.layerOrder.length; ++j)
                        object.layerOrder[j] = message.layerOrder[j];
                }
                if (message.pressed != null && Object.hasOwnProperty.call(message, "pressed"))
                    object.pressed = options.bytes === String ? $util.base64.encode(message.pressed, 0, message.pressed.length) : options.bytes === Array ? Array.prototype.slice.call(message.pressed) : message.pressed;
                if (message.keyCount != null && Object.hasOwnProperty.call(message, "keyCount"))
                    object.keyCount = message.keyCount;
                if (message.sequence != null && Object.hasOwnProperty.call(message, "sequence"))
                    object.sequence = message.sequence;
                if (message.epoch != null && Object.hasOwnProperty.call(message, "epoch"))
                    object.epoch = message.epoch;
                return object;
            };

            /**
             * Converts this State to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.State
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            State.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for State
             * @function getTypeUrl
             * @memberof zmk.input_stream.State
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            State.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.State";
            };

            return State;
        })();

        input_stream.Response = (function() {

            /**
             * Properties of a Response.
             * @memberof zmk.input_stream
             * @interface IResponse
             * @property {zmk.input_stream.IErrorResponse|null} [error] Response error
             * @property {zmk.input_stream.IOkResponse|null} [ok] Response ok
             * @property {zmk.input_stream.ICapabilities|null} [capabilities] Response capabilities
             * @property {zmk.input_stream.IState|null} [state] Response state
             * @property {zmk.input_stream.IRegistration|null} [registration] Response registration
             * @property {zmk.input_stream.IHandshakeResponse|null} [handshake] Response handshake
             * @property {zmk.input_stream.ISecurePacket|null} [secure] Response secure
             */

            /**
             * Constructs a new Response.
             * @memberof zmk.input_stream
             * @classdesc Represents a Response.
             * @implements IResponse
             * @constructor
             * @param {zmk.input_stream.IResponse=} [properties] Properties to set
             */
            function Response(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Response error.
             * @member {zmk.input_stream.IErrorResponse|null|undefined} error
             * @memberof zmk.input_stream.Response
             * @instance
             */
            Response.prototype.error = null;

            /**
             * Response ok.
             * @member {zmk.input_stream.IOkResponse|null|undefined} ok
             * @memberof zmk.input_stream.Response
             * @instance
             */
            Response.prototype.ok = null;

            /**
             * Response capabilities.
             * @member {zmk.input_stream.ICapabilities|null|undefined} capabilities
             * @memberof zmk.input_stream.Response
             * @instance
             */
            Response.prototype.capabilities = null;

            /**
             * Response state.
             * @member {zmk.input_stream.IState|null|undefined} state
             * @memberof zmk.input_stream.Response
             * @instance
             */
            Response.prototype.state = null;

            /**
             * Response registration.
             * @member {zmk.input_stream.IRegistration|null|undefined} registration
             * @memberof zmk.input_stream.Response
             * @instance
             */
            Response.prototype.registration = null;

            /**
             * Response handshake.
             * @member {zmk.input_stream.IHandshakeResponse|null|undefined} handshake
             * @memberof zmk.input_stream.Response
             * @instance
             */
            Response.prototype.handshake = null;

            /**
             * Response secure.
             * @member {zmk.input_stream.ISecurePacket|null|undefined} secure
             * @memberof zmk.input_stream.Response
             * @instance
             */
            Response.prototype.secure = null;

            // OneOf field names bound to virtual getters and setters
            let $oneOfFields;

            /**
             * Response responseType.
             * @member {"error"|"ok"|"capabilities"|"state"|"registration"|"handshake"|"secure"|undefined} responseType
             * @memberof zmk.input_stream.Response
             * @instance
             */
            Object.defineProperty(Response.prototype, "responseType", {
                get: $util.oneOfGetter($oneOfFields = ["error", "ok", "capabilities", "state", "registration", "handshake", "secure"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new Response instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.Response
             * @static
             * @param {zmk.input_stream.IResponse=} [properties] Properties to set
             * @returns {zmk.input_stream.Response} Response instance
             */
            Response.create = function create(properties) {
                return new Response(properties);
            };

            /**
             * Encodes the specified Response message. Does not implicitly {@link zmk.input_stream.Response.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.Response
             * @static
             * @param {zmk.input_stream.IResponse} message Response message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Response.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.error != null && Object.hasOwnProperty.call(message, "error"))
                    $root.zmk.input_stream.ErrorResponse.encode(message.error, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
                if (message.ok != null && Object.hasOwnProperty.call(message, "ok"))
                    $root.zmk.input_stream.OkResponse.encode(message.ok, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
                if (message.capabilities != null && Object.hasOwnProperty.call(message, "capabilities"))
                    $root.zmk.input_stream.Capabilities.encode(message.capabilities, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
                if (message.state != null && Object.hasOwnProperty.call(message, "state"))
                    $root.zmk.input_stream.State.encode(message.state, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
                if (message.registration != null && Object.hasOwnProperty.call(message, "registration"))
                    $root.zmk.input_stream.Registration.encode(message.registration, writer.uint32(/* id 5, wireType 2 =*/42).fork(), q + 1).ldelim();
                if (message.handshake != null && Object.hasOwnProperty.call(message, "handshake"))
                    $root.zmk.input_stream.HandshakeResponse.encode(message.handshake, writer.uint32(/* id 6, wireType 2 =*/50).fork(), q + 1).ldelim();
                if (message.secure != null && Object.hasOwnProperty.call(message, "secure"))
                    $root.zmk.input_stream.SecurePacket.encode(message.secure, writer.uint32(/* id 7, wireType 2 =*/58).fork(), q + 1).ldelim();
                return writer;
            };

            /**
             * Encodes the specified Response message, length delimited. Does not implicitly {@link zmk.input_stream.Response.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.Response
             * @static
             * @param {zmk.input_stream.IResponse} message Response message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Response.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Response message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.Response
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.Response} Response
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Response.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.Response();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.error = $root.zmk.input_stream.ErrorResponse.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 2: {
                            message.ok = $root.zmk.input_stream.OkResponse.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 3: {
                            message.capabilities = $root.zmk.input_stream.Capabilities.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 4: {
                            message.state = $root.zmk.input_stream.State.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 5: {
                            message.registration = $root.zmk.input_stream.Registration.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 6: {
                            message.handshake = $root.zmk.input_stream.HandshakeResponse.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 7: {
                            message.secure = $root.zmk.input_stream.SecurePacket.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a Response message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.Response
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.Response} Response
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Response.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Response message.
             * @function verify
             * @memberof zmk.input_stream.Response
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Response.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                let properties = {};
                if (message.error != null && Object.hasOwnProperty.call(message, "error")) {
                    properties.responseType = 1;
                    {
                        let error = $root.zmk.input_stream.ErrorResponse.verify(message.error, long + 1);
                        if (error)
                            return "error." + error;
                    }
                }
                if (message.ok != null && Object.hasOwnProperty.call(message, "ok")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.zmk.input_stream.OkResponse.verify(message.ok, long + 1);
                        if (error)
                            return "ok." + error;
                    }
                }
                if (message.capabilities != null && Object.hasOwnProperty.call(message, "capabilities")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.zmk.input_stream.Capabilities.verify(message.capabilities, long + 1);
                        if (error)
                            return "capabilities." + error;
                    }
                }
                if (message.state != null && Object.hasOwnProperty.call(message, "state")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.zmk.input_stream.State.verify(message.state, long + 1);
                        if (error)
                            return "state." + error;
                    }
                }
                if (message.registration != null && Object.hasOwnProperty.call(message, "registration")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.zmk.input_stream.Registration.verify(message.registration, long + 1);
                        if (error)
                            return "registration." + error;
                    }
                }
                if (message.handshake != null && Object.hasOwnProperty.call(message, "handshake")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.zmk.input_stream.HandshakeResponse.verify(message.handshake, long + 1);
                        if (error)
                            return "handshake." + error;
                    }
                }
                if (message.secure != null && Object.hasOwnProperty.call(message, "secure")) {
                    if (properties.responseType === 1)
                        return "responseType: multiple values";
                    properties.responseType = 1;
                    {
                        let error = $root.zmk.input_stream.SecurePacket.verify(message.secure, long + 1);
                        if (error)
                            return "secure." + error;
                    }
                }
                return null;
            };

            /**
             * Creates a Response message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.Response
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.Response} Response
             */
            Response.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.Response)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.Response: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.Response();
                if (object.error != null) {
                    if (!$util.isObject(object.error))
                        throw TypeError(".zmk.input_stream.Response.error: object expected");
                    message.error = $root.zmk.input_stream.ErrorResponse.fromObject(object.error, long + 1);
                }
                if (object.ok != null) {
                    if (!$util.isObject(object.ok))
                        throw TypeError(".zmk.input_stream.Response.ok: object expected");
                    message.ok = $root.zmk.input_stream.OkResponse.fromObject(object.ok, long + 1);
                }
                if (object.capabilities != null) {
                    if (!$util.isObject(object.capabilities))
                        throw TypeError(".zmk.input_stream.Response.capabilities: object expected");
                    message.capabilities = $root.zmk.input_stream.Capabilities.fromObject(object.capabilities, long + 1);
                }
                if (object.state != null) {
                    if (!$util.isObject(object.state))
                        throw TypeError(".zmk.input_stream.Response.state: object expected");
                    message.state = $root.zmk.input_stream.State.fromObject(object.state, long + 1);
                }
                if (object.registration != null) {
                    if (!$util.isObject(object.registration))
                        throw TypeError(".zmk.input_stream.Response.registration: object expected");
                    message.registration = $root.zmk.input_stream.Registration.fromObject(object.registration, long + 1);
                }
                if (object.handshake != null) {
                    if (!$util.isObject(object.handshake))
                        throw TypeError(".zmk.input_stream.Response.handshake: object expected");
                    message.handshake = $root.zmk.input_stream.HandshakeResponse.fromObject(object.handshake, long + 1);
                }
                if (object.secure != null) {
                    if (!$util.isObject(object.secure))
                        throw TypeError(".zmk.input_stream.Response.secure: object expected");
                    message.secure = $root.zmk.input_stream.SecurePacket.fromObject(object.secure, long + 1);
                }
                return message;
            };

            /**
             * Creates a plain object from a Response message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.Response
             * @static
             * @param {zmk.input_stream.Response} message Response
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Response.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (message.error != null && Object.hasOwnProperty.call(message, "error")) {
                    object.error = $root.zmk.input_stream.ErrorResponse.toObject(message.error, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "error";
                }
                if (message.ok != null && Object.hasOwnProperty.call(message, "ok")) {
                    object.ok = $root.zmk.input_stream.OkResponse.toObject(message.ok, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "ok";
                }
                if (message.capabilities != null && Object.hasOwnProperty.call(message, "capabilities")) {
                    object.capabilities = $root.zmk.input_stream.Capabilities.toObject(message.capabilities, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "capabilities";
                }
                if (message.state != null && Object.hasOwnProperty.call(message, "state")) {
                    object.state = $root.zmk.input_stream.State.toObject(message.state, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "state";
                }
                if (message.registration != null && Object.hasOwnProperty.call(message, "registration")) {
                    object.registration = $root.zmk.input_stream.Registration.toObject(message.registration, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "registration";
                }
                if (message.handshake != null && Object.hasOwnProperty.call(message, "handshake")) {
                    object.handshake = $root.zmk.input_stream.HandshakeResponse.toObject(message.handshake, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "handshake";
                }
                if (message.secure != null && Object.hasOwnProperty.call(message, "secure")) {
                    object.secure = $root.zmk.input_stream.SecurePacket.toObject(message.secure, options, q + 1);
                    if (options.oneofs)
                        object.responseType = "secure";
                }
                return object;
            };

            /**
             * Converts this Response to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.Response
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Response.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for Response
             * @function getTypeUrl
             * @memberof zmk.input_stream.Response
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            Response.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.Response";
            };

            return Response;
        })();

        input_stream.KeyEventNotification = (function() {

            /**
             * Properties of a KeyEventNotification.
             * @memberof zmk.input_stream
             * @interface IKeyEventNotification
             * @property {number|null} [position] KeyEventNotification position
             * @property {boolean|null} [pressed] KeyEventNotification pressed
             * @property {number|null} [behaviorId] KeyEventNotification behaviorId
             * @property {number|null} [param1] KeyEventNotification param1
             * @property {number|null} [param2] KeyEventNotification param2
             */

            /**
             * Constructs a new KeyEventNotification.
             * @memberof zmk.input_stream
             * @classdesc Represents a KeyEventNotification.
             * @implements IKeyEventNotification
             * @constructor
             * @param {zmk.input_stream.IKeyEventNotification=} [properties] Properties to set
             */
            function KeyEventNotification(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * KeyEventNotification position.
             * @member {number} position
             * @memberof zmk.input_stream.KeyEventNotification
             * @instance
             */
            KeyEventNotification.prototype.position = 0;

            /**
             * KeyEventNotification pressed.
             * @member {boolean} pressed
             * @memberof zmk.input_stream.KeyEventNotification
             * @instance
             */
            KeyEventNotification.prototype.pressed = false;

            /**
             * KeyEventNotification behaviorId.
             * @member {number} behaviorId
             * @memberof zmk.input_stream.KeyEventNotification
             * @instance
             */
            KeyEventNotification.prototype.behaviorId = 0;

            /**
             * KeyEventNotification param1.
             * @member {number} param1
             * @memberof zmk.input_stream.KeyEventNotification
             * @instance
             */
            KeyEventNotification.prototype.param1 = 0;

            /**
             * KeyEventNotification param2.
             * @member {number} param2
             * @memberof zmk.input_stream.KeyEventNotification
             * @instance
             */
            KeyEventNotification.prototype.param2 = 0;

            /**
             * Creates a new KeyEventNotification instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.KeyEventNotification
             * @static
             * @param {zmk.input_stream.IKeyEventNotification=} [properties] Properties to set
             * @returns {zmk.input_stream.KeyEventNotification} KeyEventNotification instance
             */
            KeyEventNotification.create = function create(properties) {
                return new KeyEventNotification(properties);
            };

            /**
             * Encodes the specified KeyEventNotification message. Does not implicitly {@link zmk.input_stream.KeyEventNotification.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.KeyEventNotification
             * @static
             * @param {zmk.input_stream.IKeyEventNotification} message KeyEventNotification message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            KeyEventNotification.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.position != null && Object.hasOwnProperty.call(message, "position"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.position);
                if (message.pressed != null && Object.hasOwnProperty.call(message, "pressed"))
                    writer.uint32(/* id 2, wireType 0 =*/16).bool(message.pressed);
                if (message.behaviorId != null && Object.hasOwnProperty.call(message, "behaviorId"))
                    writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.behaviorId);
                if (message.param1 != null && Object.hasOwnProperty.call(message, "param1"))
                    writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.param1);
                if (message.param2 != null && Object.hasOwnProperty.call(message, "param2"))
                    writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.param2);
                return writer;
            };

            /**
             * Encodes the specified KeyEventNotification message, length delimited. Does not implicitly {@link zmk.input_stream.KeyEventNotification.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.KeyEventNotification
             * @static
             * @param {zmk.input_stream.IKeyEventNotification} message KeyEventNotification message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            KeyEventNotification.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a KeyEventNotification message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.KeyEventNotification
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.KeyEventNotification} KeyEventNotification
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            KeyEventNotification.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.KeyEventNotification();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.position = reader.uint32();
                            break;
                        }
                    case 2: {
                            message.pressed = reader.bool();
                            break;
                        }
                    case 3: {
                            message.behaviorId = reader.uint32();
                            break;
                        }
                    case 4: {
                            message.param1 = reader.uint32();
                            break;
                        }
                    case 5: {
                            message.param2 = reader.uint32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a KeyEventNotification message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.KeyEventNotification
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.KeyEventNotification} KeyEventNotification
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            KeyEventNotification.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a KeyEventNotification message.
             * @function verify
             * @memberof zmk.input_stream.KeyEventNotification
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            KeyEventNotification.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.position != null && Object.hasOwnProperty.call(message, "position"))
                    if (!$util.isInteger(message.position))
                        return "position: integer expected";
                if (message.pressed != null && Object.hasOwnProperty.call(message, "pressed"))
                    if (typeof message.pressed !== "boolean")
                        return "pressed: boolean expected";
                if (message.behaviorId != null && Object.hasOwnProperty.call(message, "behaviorId"))
                    if (!$util.isInteger(message.behaviorId))
                        return "behaviorId: integer expected";
                if (message.param1 != null && Object.hasOwnProperty.call(message, "param1"))
                    if (!$util.isInteger(message.param1))
                        return "param1: integer expected";
                if (message.param2 != null && Object.hasOwnProperty.call(message, "param2"))
                    if (!$util.isInteger(message.param2))
                        return "param2: integer expected";
                return null;
            };

            /**
             * Creates a KeyEventNotification message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.KeyEventNotification
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.KeyEventNotification} KeyEventNotification
             */
            KeyEventNotification.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.KeyEventNotification)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.KeyEventNotification: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.KeyEventNotification();
                if (object.position != null)
                    message.position = object.position >>> 0;
                if (object.pressed != null)
                    message.pressed = Boolean(object.pressed);
                if (object.behaviorId != null)
                    message.behaviorId = object.behaviorId >>> 0;
                if (object.param1 != null)
                    message.param1 = object.param1 >>> 0;
                if (object.param2 != null)
                    message.param2 = object.param2 >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a KeyEventNotification message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.KeyEventNotification
             * @static
             * @param {zmk.input_stream.KeyEventNotification} message KeyEventNotification
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            KeyEventNotification.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.position = 0;
                    object.pressed = false;
                    object.behaviorId = 0;
                    object.param1 = 0;
                    object.param2 = 0;
                }
                if (message.position != null && Object.hasOwnProperty.call(message, "position"))
                    object.position = message.position;
                if (message.pressed != null && Object.hasOwnProperty.call(message, "pressed"))
                    object.pressed = message.pressed;
                if (message.behaviorId != null && Object.hasOwnProperty.call(message, "behaviorId"))
                    object.behaviorId = message.behaviorId;
                if (message.param1 != null && Object.hasOwnProperty.call(message, "param1"))
                    object.param1 = message.param1;
                if (message.param2 != null && Object.hasOwnProperty.call(message, "param2"))
                    object.param2 = message.param2;
                return object;
            };

            /**
             * Converts this KeyEventNotification to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.KeyEventNotification
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            KeyEventNotification.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for KeyEventNotification
             * @function getTypeUrl
             * @memberof zmk.input_stream.KeyEventNotification
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            KeyEventNotification.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.KeyEventNotification";
            };

            return KeyEventNotification;
        })();

        input_stream.LayerChangeNotification = (function() {

            /**
             * Properties of a LayerChangeNotification.
             * @memberof zmk.input_stream
             * @interface ILayerChangeNotification
             * @property {number|null} [layerIndex] LayerChangeNotification layerIndex
             */

            /**
             * Constructs a new LayerChangeNotification.
             * @memberof zmk.input_stream
             * @classdesc Represents a LayerChangeNotification.
             * @implements ILayerChangeNotification
             * @constructor
             * @param {zmk.input_stream.ILayerChangeNotification=} [properties] Properties to set
             */
            function LayerChangeNotification(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * LayerChangeNotification layerIndex.
             * @member {number} layerIndex
             * @memberof zmk.input_stream.LayerChangeNotification
             * @instance
             */
            LayerChangeNotification.prototype.layerIndex = 0;

            /**
             * Creates a new LayerChangeNotification instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.LayerChangeNotification
             * @static
             * @param {zmk.input_stream.ILayerChangeNotification=} [properties] Properties to set
             * @returns {zmk.input_stream.LayerChangeNotification} LayerChangeNotification instance
             */
            LayerChangeNotification.create = function create(properties) {
                return new LayerChangeNotification(properties);
            };

            /**
             * Encodes the specified LayerChangeNotification message. Does not implicitly {@link zmk.input_stream.LayerChangeNotification.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.LayerChangeNotification
             * @static
             * @param {zmk.input_stream.ILayerChangeNotification} message LayerChangeNotification message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            LayerChangeNotification.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.layerIndex != null && Object.hasOwnProperty.call(message, "layerIndex"))
                    writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.layerIndex);
                return writer;
            };

            /**
             * Encodes the specified LayerChangeNotification message, length delimited. Does not implicitly {@link zmk.input_stream.LayerChangeNotification.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.LayerChangeNotification
             * @static
             * @param {zmk.input_stream.ILayerChangeNotification} message LayerChangeNotification message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            LayerChangeNotification.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a LayerChangeNotification message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.LayerChangeNotification
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.LayerChangeNotification} LayerChangeNotification
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            LayerChangeNotification.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.LayerChangeNotification();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.layerIndex = reader.uint32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a LayerChangeNotification message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.LayerChangeNotification
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.LayerChangeNotification} LayerChangeNotification
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            LayerChangeNotification.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a LayerChangeNotification message.
             * @function verify
             * @memberof zmk.input_stream.LayerChangeNotification
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            LayerChangeNotification.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.layerIndex != null && Object.hasOwnProperty.call(message, "layerIndex"))
                    if (!$util.isInteger(message.layerIndex))
                        return "layerIndex: integer expected";
                return null;
            };

            /**
             * Creates a LayerChangeNotification message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.LayerChangeNotification
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.LayerChangeNotification} LayerChangeNotification
             */
            LayerChangeNotification.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.LayerChangeNotification)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.LayerChangeNotification: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.LayerChangeNotification();
                if (object.layerIndex != null)
                    message.layerIndex = object.layerIndex >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a LayerChangeNotification message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.LayerChangeNotification
             * @static
             * @param {zmk.input_stream.LayerChangeNotification} message LayerChangeNotification
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            LayerChangeNotification.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults)
                    object.layerIndex = 0;
                if (message.layerIndex != null && Object.hasOwnProperty.call(message, "layerIndex"))
                    object.layerIndex = message.layerIndex;
                return object;
            };

            /**
             * Converts this LayerChangeNotification to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.LayerChangeNotification
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            LayerChangeNotification.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for LayerChangeNotification
             * @function getTypeUrl
             * @memberof zmk.input_stream.LayerChangeNotification
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            LayerChangeNotification.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.LayerChangeNotification";
            };

            return LayerChangeNotification;
        })();

        input_stream.Notification = (function() {

            /**
             * Properties of a Notification.
             * @memberof zmk.input_stream
             * @interface INotification
             * @property {zmk.input_stream.IKeyEventNotification|null} [keyEvent] Notification keyEvent
             * @property {zmk.input_stream.ILayerChangeNotification|null} [layerChange] Notification layerChange
             * @property {zmk.input_stream.IState|null} [state] Notification state
             * @property {zmk.input_stream.ISecurePacket|null} [secure] Notification secure
             * @property {number|null} [sequence] Notification sequence
             * @property {number|null} [epoch] Notification epoch
             */

            /**
             * Constructs a new Notification.
             * @memberof zmk.input_stream
             * @classdesc Represents a Notification.
             * @implements INotification
             * @constructor
             * @param {zmk.input_stream.INotification=} [properties] Properties to set
             */
            function Notification(properties) {
                if (properties)
                    for (let keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Notification keyEvent.
             * @member {zmk.input_stream.IKeyEventNotification|null|undefined} keyEvent
             * @memberof zmk.input_stream.Notification
             * @instance
             */
            Notification.prototype.keyEvent = null;

            /**
             * Notification layerChange.
             * @member {zmk.input_stream.ILayerChangeNotification|null|undefined} layerChange
             * @memberof zmk.input_stream.Notification
             * @instance
             */
            Notification.prototype.layerChange = null;

            /**
             * Notification state.
             * @member {zmk.input_stream.IState|null|undefined} state
             * @memberof zmk.input_stream.Notification
             * @instance
             */
            Notification.prototype.state = null;

            /**
             * Notification secure.
             * @member {zmk.input_stream.ISecurePacket|null|undefined} secure
             * @memberof zmk.input_stream.Notification
             * @instance
             */
            Notification.prototype.secure = null;

            /**
             * Notification sequence.
             * @member {number} sequence
             * @memberof zmk.input_stream.Notification
             * @instance
             */
            Notification.prototype.sequence = 0;

            /**
             * Notification epoch.
             * @member {number} epoch
             * @memberof zmk.input_stream.Notification
             * @instance
             */
            Notification.prototype.epoch = 0;

            // OneOf field names bound to virtual getters and setters
            let $oneOfFields;

            /**
             * Notification notificationType.
             * @member {"keyEvent"|"layerChange"|"state"|"secure"|undefined} notificationType
             * @memberof zmk.input_stream.Notification
             * @instance
             */
            Object.defineProperty(Notification.prototype, "notificationType", {
                get: $util.oneOfGetter($oneOfFields = ["keyEvent", "layerChange", "state", "secure"]),
                set: $util.oneOfSetter($oneOfFields)
            });

            /**
             * Creates a new Notification instance using the specified properties.
             * @function create
             * @memberof zmk.input_stream.Notification
             * @static
             * @param {zmk.input_stream.INotification=} [properties] Properties to set
             * @returns {zmk.input_stream.Notification} Notification instance
             */
            Notification.create = function create(properties) {
                return new Notification(properties);
            };

            /**
             * Encodes the specified Notification message. Does not implicitly {@link zmk.input_stream.Notification.verify|verify} messages.
             * @function encode
             * @memberof zmk.input_stream.Notification
             * @static
             * @param {zmk.input_stream.INotification} message Notification message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Notification.encode = function encode(message, writer, q) {
                if (!writer)
                    writer = $Writer.create();
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                if (message.keyEvent != null && Object.hasOwnProperty.call(message, "keyEvent"))
                    $root.zmk.input_stream.KeyEventNotification.encode(message.keyEvent, writer.uint32(/* id 1, wireType 2 =*/10).fork(), q + 1).ldelim();
                if (message.layerChange != null && Object.hasOwnProperty.call(message, "layerChange"))
                    $root.zmk.input_stream.LayerChangeNotification.encode(message.layerChange, writer.uint32(/* id 2, wireType 2 =*/18).fork(), q + 1).ldelim();
                if (message.state != null && Object.hasOwnProperty.call(message, "state"))
                    $root.zmk.input_stream.State.encode(message.state, writer.uint32(/* id 3, wireType 2 =*/26).fork(), q + 1).ldelim();
                if (message.secure != null && Object.hasOwnProperty.call(message, "secure"))
                    $root.zmk.input_stream.SecurePacket.encode(message.secure, writer.uint32(/* id 4, wireType 2 =*/34).fork(), q + 1).ldelim();
                if (message.sequence != null && Object.hasOwnProperty.call(message, "sequence"))
                    writer.uint32(/* id 10, wireType 0 =*/80).uint32(message.sequence);
                if (message.epoch != null && Object.hasOwnProperty.call(message, "epoch"))
                    writer.uint32(/* id 11, wireType 0 =*/88).uint32(message.epoch);
                return writer;
            };

            /**
             * Encodes the specified Notification message, length delimited. Does not implicitly {@link zmk.input_stream.Notification.verify|verify} messages.
             * @function encodeDelimited
             * @memberof zmk.input_stream.Notification
             * @static
             * @param {zmk.input_stream.INotification} message Notification message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Notification.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Notification message from the specified reader or buffer.
             * @function decode
             * @memberof zmk.input_stream.Notification
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {zmk.input_stream.Notification} Notification
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Notification.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let end, message;
                if (length === undefined)
                    end = reader.len;
                else {
                    end = reader.pos + length;
                    if (end > reader.len)
                        throw RangeError("index out of range");
                    length = reader.len;
                    reader.len = end;
                }
                message = new $root.zmk.input_stream.Notification();
                while (reader.pos < end) {
                    let tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.keyEvent = $root.zmk.input_stream.KeyEventNotification.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 2: {
                            message.layerChange = $root.zmk.input_stream.LayerChangeNotification.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 3: {
                            message.state = $root.zmk.input_stream.State.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 4: {
                            message.secure = $root.zmk.input_stream.SecurePacket.decode(reader, reader.uint32(), undefined, long + 1);
                            break;
                        }
                    case 10: {
                            message.sequence = reader.uint32();
                            break;
                        }
                    case 11: {
                            message.epoch = reader.uint32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                if (length !== undefined) {
                    if (reader.pos !== end)
                        throw RangeError("index out of range");
                    reader.len = length;
                }
                return message;
            };

            /**
             * Decodes a Notification message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof zmk.input_stream.Notification
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {zmk.input_stream.Notification} Notification
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Notification.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Notification message.
             * @function verify
             * @memberof zmk.input_stream.Notification
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Notification.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                let properties = {};
                if (message.keyEvent != null && Object.hasOwnProperty.call(message, "keyEvent")) {
                    properties.notificationType = 1;
                    {
                        let error = $root.zmk.input_stream.KeyEventNotification.verify(message.keyEvent, long + 1);
                        if (error)
                            return "keyEvent." + error;
                    }
                }
                if (message.layerChange != null && Object.hasOwnProperty.call(message, "layerChange")) {
                    if (properties.notificationType === 1)
                        return "notificationType: multiple values";
                    properties.notificationType = 1;
                    {
                        let error = $root.zmk.input_stream.LayerChangeNotification.verify(message.layerChange, long + 1);
                        if (error)
                            return "layerChange." + error;
                    }
                }
                if (message.state != null && Object.hasOwnProperty.call(message, "state")) {
                    if (properties.notificationType === 1)
                        return "notificationType: multiple values";
                    properties.notificationType = 1;
                    {
                        let error = $root.zmk.input_stream.State.verify(message.state, long + 1);
                        if (error)
                            return "state." + error;
                    }
                }
                if (message.secure != null && Object.hasOwnProperty.call(message, "secure")) {
                    if (properties.notificationType === 1)
                        return "notificationType: multiple values";
                    properties.notificationType = 1;
                    {
                        let error = $root.zmk.input_stream.SecurePacket.verify(message.secure, long + 1);
                        if (error)
                            return "secure." + error;
                    }
                }
                if (message.sequence != null && Object.hasOwnProperty.call(message, "sequence"))
                    if (!$util.isInteger(message.sequence))
                        return "sequence: integer expected";
                if (message.epoch != null && Object.hasOwnProperty.call(message, "epoch"))
                    if (!$util.isInteger(message.epoch))
                        return "epoch: integer expected";
                return null;
            };

            /**
             * Creates a Notification message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof zmk.input_stream.Notification
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {zmk.input_stream.Notification} Notification
             */
            Notification.fromObject = function fromObject(object, long) {
                if (object instanceof $root.zmk.input_stream.Notification)
                    return object;
                if (!$util.isObject(object))
                    throw TypeError(".zmk.input_stream.Notification: object expected");
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                let message = new $root.zmk.input_stream.Notification();
                if (object.keyEvent != null) {
                    if (!$util.isObject(object.keyEvent))
                        throw TypeError(".zmk.input_stream.Notification.keyEvent: object expected");
                    message.keyEvent = $root.zmk.input_stream.KeyEventNotification.fromObject(object.keyEvent, long + 1);
                }
                if (object.layerChange != null) {
                    if (!$util.isObject(object.layerChange))
                        throw TypeError(".zmk.input_stream.Notification.layerChange: object expected");
                    message.layerChange = $root.zmk.input_stream.LayerChangeNotification.fromObject(object.layerChange, long + 1);
                }
                if (object.state != null) {
                    if (!$util.isObject(object.state))
                        throw TypeError(".zmk.input_stream.Notification.state: object expected");
                    message.state = $root.zmk.input_stream.State.fromObject(object.state, long + 1);
                }
                if (object.secure != null) {
                    if (!$util.isObject(object.secure))
                        throw TypeError(".zmk.input_stream.Notification.secure: object expected");
                    message.secure = $root.zmk.input_stream.SecurePacket.fromObject(object.secure, long + 1);
                }
                if (object.sequence != null)
                    message.sequence = object.sequence >>> 0;
                if (object.epoch != null)
                    message.epoch = object.epoch >>> 0;
                return message;
            };

            /**
             * Creates a plain object from a Notification message. Also converts values to other types if specified.
             * @function toObject
             * @memberof zmk.input_stream.Notification
             * @static
             * @param {zmk.input_stream.Notification} message Notification
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Notification.toObject = function toObject(message, options, q) {
                if (!options)
                    options = {};
                if (q === undefined)
                    q = 0;
                if (q > $util.recursionLimit)
                    throw Error("max depth exceeded");
                let object = {};
                if (options.defaults) {
                    object.sequence = 0;
                    object.epoch = 0;
                }
                if (message.keyEvent != null && Object.hasOwnProperty.call(message, "keyEvent")) {
                    object.keyEvent = $root.zmk.input_stream.KeyEventNotification.toObject(message.keyEvent, options, q + 1);
                    if (options.oneofs)
                        object.notificationType = "keyEvent";
                }
                if (message.layerChange != null && Object.hasOwnProperty.call(message, "layerChange")) {
                    object.layerChange = $root.zmk.input_stream.LayerChangeNotification.toObject(message.layerChange, options, q + 1);
                    if (options.oneofs)
                        object.notificationType = "layerChange";
                }
                if (message.state != null && Object.hasOwnProperty.call(message, "state")) {
                    object.state = $root.zmk.input_stream.State.toObject(message.state, options, q + 1);
                    if (options.oneofs)
                        object.notificationType = "state";
                }
                if (message.secure != null && Object.hasOwnProperty.call(message, "secure")) {
                    object.secure = $root.zmk.input_stream.SecurePacket.toObject(message.secure, options, q + 1);
                    if (options.oneofs)
                        object.notificationType = "secure";
                }
                if (message.sequence != null && Object.hasOwnProperty.call(message, "sequence"))
                    object.sequence = message.sequence;
                if (message.epoch != null && Object.hasOwnProperty.call(message, "epoch"))
                    object.epoch = message.epoch;
                return object;
            };

            /**
             * Converts this Notification to JSON.
             * @function toJSON
             * @memberof zmk.input_stream.Notification
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Notification.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for Notification
             * @function getTypeUrl
             * @memberof zmk.input_stream.Notification
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            Notification.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/zmk.input_stream.Notification";
            };

            return Notification;
        })();

        return input_stream;
    })();

    return zmk;
})();

export { $root as default };
