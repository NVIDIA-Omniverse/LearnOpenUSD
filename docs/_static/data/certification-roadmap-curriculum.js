/*
 * SPDX-FileCopyrightText: Copyright (c) 2026 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
 * SPDX-License-Identifier: Apache-2.0
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
// Stable topic IDs preserve learners' progress as lesson titles or links change.
(() => {
  "use strict";
  // On the docs site, resolve lessons against this build so links work in every
  // version and in local builds. Standalone copies fall back to the published site.
  const root = document.documentElement.dataset.content_root;
  const learn = root ? new URL(root, location.href).href : "https://docs.nvidia.com/learn-openusd/latest/";
  const official = "https://www.nvidia.com/en-us/learn/certification/";
  const guide = "https://developer.nvidia.com/downloads/omniverse/learning/openusd/ncp-openusd-development-study-guide-v0.1.pdf";
  const refs = {
    stage: ["Stage", "stage-setting/stage.html"],
    layers: ["Layers", "composition-basics/layers.html"],
    properties: ["Properties", "stage-setting/properties/index.html"],
    rel: ["Relationships", "stage-setting/properties/relationships.html"],
    schema: ["Schemas", "scene-description-blueprints/schemas.html"],
    formats: ["OpenUSD File Formats", "stage-setting/usd-file-formats.html"],
    time: ["Time Codes and Time Samples", "stage-setting/timecodes-timesamples.html"],
    metadata: ["Metadata", "stage-setting/metadata.html"],
    value: ["Value Resolution", "beyond-basics/value-resolution.html"],
    arcs: ["Composition Arcs and Strength Ordering", "composition-basics/strength-ordering.html"],
    refpay: ["References and Payloads", "creating-composition-arcs/references-payloads/index.html"],
    variants: ["Variant Sets Basics", "composition-basics/variant-sets.html"],
    liverps: ["What Is LIVERPS?", "creating-composition-arcs/strength-ordering/what-is-liverps.html"],
    tracing: ["Tracing Through LIVERPS", "creating-composition-arcs/strength-ordering/tracing-through-liverps.html"],
    refine: ["Inherits and Specializes", "creating-composition-arcs/inherits-specializes/index.html"],
    muting: ["Edit Targets and Layer Muting", "beyond-basics/edit-targets-layer-muting.html"],
    workstreams: ["Modeling Workstreams With Layer Stacks", "asset-structure/workstreams/modeling-workstreams.html"],
    addwork: ["Exercise · Adding User Workstreams", "asset-structure/workstreams/adding-user-workstreams.html"],
    asset: ["What Is an Asset Interface?", "asset-structure/asset-structure-principles/asset-interface-pt1.html"],
    encapsulate: ["Exercise · Encapsulating Your Asset", "asset-structure/asset-structure-principles/encapsulating-your-asset.html"],
    units: ["Units in OpenUSD", "beyond-basics/units.html"],
    custom: ["Custom Properties", "beyond-basics/custom-properties.html"],
    exchange: ["What Is Data Exchange?", "data-exchange/data-exchange/what-is-data-exchange.html"],
    validate: ["What Is Asset Validation?", "data-exchange/asset-validation/what-is-asset-validation.html"],
    validationLab: ["Exercise · Asset Validation and Testing", "data-exchange/asset-validation/exercise-asset-validation-testing.html"],
    exportLab: ["Exercise · Adding an Export Option", "data-exchange/data-transformation/exercise-export-option.html"],
    converter: ["Exercise · Anatomy of a Converter", "data-exchange/data-exchange/exercise.html"],
    materials: ["Exercise · Extracting Materials", "data-exchange/data-extraction/exercise-extracting-materials.html"],
    intro: ["What Is OpenUSD?", "what-openusd/index.html"],
    hydra: ["Hydra", "beyond-basics/hydra.html"],
    instances: ["What Is Instancing?", "asset-modularity-instancing/what-is-instancing.html"],
    pattern: ["Reference/Payload Pattern", "asset-structure/reference-payload-pattern/what-is-ref-payload-pattern.html"],
    prototype: ["Exercise · Author Scenegraph Instancing", "asset-modularity-instancing/authoring-scenegraph-instancing/exercise-authoring-scenegraph-instancing.html"],
    points: ["Exercise · Authoring Point Instancing", "asset-modularity-instancing/authoring-point-instancing/exercise-authoring-point-instancing.html"],
    pointRefine: ["Refining Point Instances", "asset-modularity-instancing/refining-point-instances.html"],
    nativeRefine: ["Refining Scenegraph Instances", "asset-modularity-instancing/refining-scenegraph-instances/index.html"],
    primvars: ["Primvars", "beyond-basics/primvars.html"],
    traversal: ["Stage Traversal", "beyond-basics/stage-traversal.html"],
    kinds: ["Model Kinds", "beyond-basics/model-kinds.html"],
    lights: ["Lights", "scene-description-blueprints/lights.html"],
    defaultPrim: ["Default Prim", "composition-basics/default-prim.html"],
    setup: ["Installing usdview and Setting Up Python", "usdview-install-instructions.html"],
    aousd: ["Alliance for OpenUSD", "https://aousd.org/"],
    physics: ["OpenUSD · Physics schema", "https://openusd.org/release/api/usd_physics_page_front.html"],
    sdf: ["OpenUSD · Scene description data types", "https://openusd.org/release/api/_usd__page__datatypes.html"],
    bounds: ["OpenUSD · UsdGeomBoundable", "https://openusd.org/release/api/class_usd_geom_boundable.html"],
    offset: ["OpenUSD · Time samples and layer offsets", "https://openusd.org/release/tut_xforms.html"],
    tools: ["OpenUSD · USD toolset", "https://openusd.org/release/toolset.html"],
    stack: ["OpenUSD · UsdProperty and GetPropertyStack", "https://openusd.org/release/api/class_usd_property.html"],
    perf: ["OpenUSD · Maximizing USD Performance", "https://openusd.org/release/maxperf.html"],
    changes: ["OpenUSD · SdfChangeBlock", "https://openusd.org/release/api/class_sdf_change_block.html"],
    resolver: ["OpenUSD · Asset resolution", "https://openusd.org/release/api/ar_page_front.html"],
    genSchema: ["OpenUSD · Generating New Schema Classes", "https://openusd.org/release/tut_generating_new_schema.html"],
    filePlugin: ["OpenUSD · Creating a File Format Plugin", "https://openusd.org/release/api/_sdf__page__file_format_plugin.html"],
    shading: ["OpenUSD · Simple Shading in USD", "https://openusd.org/release/tut_simple_shading.html"],
    preview: ["OpenUSD · UsdPreviewSurface specification", "https://openusd.org/release/spec_usdpreviewsurface.html"]
  };
  // Each domain has paired concept and application branches in suggested study order.
  const topic = (id, title, goal, reading, prompt, check) => ({id, title, goal, reading, prompt, check});
  const domain = (id, title, weight, page, pairs) => ({id, title, weight, page, pairs});
  const associate = {
    label: "Associate", code: "NCA-OFW", name: "OpenUSD Foundations and Workflows",
    url: official + "openusd-foundations-workflows-associate/",
    guide: "https://developer.nvidia.com/downloads/omniverse/learning/openusd/nca-openusd-foundations-and-workflows-study-guide-v0.4.pdf",
    duration: "60 minutes", questions: "50–60 questions",
    focus: "Explain how a scene is composed and plan how teams exchange and reuse assets.",
    comparison: "Study workflow architecture (24%) and ecosystem value (23%), including team ownership, tool compatibility, and adoption decisions.",
    approach: "Work through scenarios. Sketch the workflow, choose a feature, and explain how you would verify the result in the receiving tool.",
    review: "A supplier updates a robot arm used in three production cells. Diagram how the revision reaches each cell, predict which local edits survive, and choose a check that proves the handoff worked.",
    reviewCheck: "Your diagram should identify the published asset, its consumers, and the owner of each layer. Justify your composition arcs, identify a path or unit assumption, and name a measurable benefit for the team.",
    domains: [
      domain("fundamentals", "OpenUSD Fundamentals", 27, 7, [
        [topic("scene-model", "Stages, layers & prims", "Read a scene as a hierarchy. Distinguish the composed stage, the layers that contribute opinions, and the prims and properties you inspect.", ["stage","layers","properties"], "A lighting artist opens one root file and sees geometry authored in another. Which object shows the combined scene, and where would you look for the authored opinion?", "Inspect the composed stage for the visible prim. Look in its contributing layers to find the prim or property spec that authored the opinion."),
         topic("format", "Choose a file format", "Choose an encoding or delivery package for a reviewer, a runtime, or a distribution partner.", ["formats"], "A reviewer needs readable diffs, a viewer needs efficient access to a large layer, and a partner needs a portable package. What would you send each?", "Use USDA for text review, USDC for compact binary access, and USDZ to package supported dependencies. Verify that the recipient supports the data and assets inside the package.")],
        [topic("properties", "Properties, schemas & time", "Distinguish attribute values, relationship targets, metadata, schema fallbacks, and time samples.", ["rel","schema","time","metadata","value"], "A robot has a changing joint angle, a link to its material, and a stage-wide unit convention. How would you represent each?", "An attribute can hold time samples for the angle and a relationship can target the material. The stage’s linear-unit convention belongs in metadata. Querying at default time and a numeric time can produce different results."),
         topic("behavior", "Separate data from behavior", "Identify what a schema can describe and which capability the consuming application must provide.", ["schema","physics"], "The inspection viewer opens a robot with collision data. What evidence would show that a second tool can simulate it?", "Check that the collision API and geometry survive exchange. Then run a contact test in a tool with a compatible physics implementation. A visible mesh alone cannot establish simulation support.")]
      ]),
      domain("assembly", "Composition and Scene Assembly", 26, 11, [
        [topic("asset-arcs", "Composition arcs", "Recognize what sublayers, references, payloads, inherits, specializes, and variant sets contribute to an assembly.", ["arcs","refpay","refine"], "A cell has separate departmental layers and reuses an arm asset in three locations. Which composition mechanisms address those two needs?", "Combine departmental opinions on shared paths with sublayers. Reference the arm at each placement. A payload provides a load boundary when heavy contents should be optional."),
         topic("load", "Plan a lightweight assembly", "Choose between reuse, deferred loading, and selectable configurations for a specific requirement.", ["refpay","variants","pattern"], "The factory opens slowly. Operators need the cell identities immediately and detailed grippers only on demand. How would you expose both?", "Keep the asset interface lightweight and put heavy geometry behind a payload. Use a variant when a consumer must select a named configuration, such as the gripper model.")],
        [topic("strength", "Opinion strength & variants", "Predict a composed value from layer order, composition arcs, and a selected variant.", ["liverps","value","variants"], "Two sublayers author a color on the same prim and the root has no color opinion. How would you predict which color appears?", "Check the layer-stack order. For these simple authored values the first sublayer in the list is stronger. If variants or other arcs contribute, also trace their position in composition."),
         topic("missing", "Explain a missing edit", "Distinguish an overridden opinion from an unloaded payload, a muted layer, or a different variant selection.", ["muting","tracing"], "A supplier’s new color exists in its published layer but a cell still shows the old one. How would you narrow down the cause?", "Verify the selected variant and loaded layers, then look for a stronger opinion at the same property path. Explain who owns the stronger layer before proposing an edit.")]
      ]),
      domain("architecture", "Workflow Architecture", 24, 14, [
        [topic("workstreams", "Workstreams & ownership", "Plan layer ownership, naming, version conventions, dependencies, and approval points across teams.", ["workstreams","asset"], "Sketch how geometry and look-development teams can publish independent updates to one arm.", "Assign a layer and owner to each workstream. Draw the assembly and consuming cell, identify the published revision, and mark where integration is approved."),
         topic("handoff", "Design a handoff", "Define an asset interface and a concrete acceptance check for its consumer.", ["asset","units","validate"], "An upstream team wants to rename a prim used by downstream bindings. What should the handoff specify?", "Document the stable public path, units, and version policy. Locate dependent targets, agree on a migration, and test a representative consuming stage after the change.")],
        [topic("extension", "Properties & extensions", "Decide when an existing schema, a custom property, or a reusable custom schema fits a workflow.", ["custom","schema"], "One team needs a local inspection tag. Several tools later need common typed fields and documented meaning. How does the design change?", "Start by checking existing schemas. A namespaced custom attribute can carry the local value. A shared schema can define a reusable contract once tools agree to implement its meaning."),
         topic("bottleneck", "Map a pipeline bottleneck", "Trace source data, conversions, and validation to the point where a consumer loses information.", ["exchange","validate","units"], "Parts arrive at the correct scale in authoring but the wrong scale in review. What belongs on your workflow diagram?", "Label the source unit, exporter, stage metadata, consumer assumptions, and owner at each handoff. Validate a known physical dimension in the receiving application.")]
      ]),
      domain("ecosystem", "OpenUSD Value and Ecosystem", 23, 17, [
        [topic("hydra", "Hydra & visualization", "Explain Hydra’s role between scene data and a rendering implementation. Compare interactive review with offline output.", ["hydra","intro"], "Why could two viewers show different images from the same asset?", "Identify the renderer, supported material features, and viewing configuration in each tool. Hydra provides a rendering architecture. Renderers and integrations determine which features reach the image."),
         topic("compatibility", "Evaluate tool compatibility", "Turn a claim of USD support into a small test of a real production requirement.", ["exchange","validate","hydra"], "Two tools both open the factory model. What test would establish whether they support your look-review workflow?", "Exchange a representative asset with a binding, a variant, and external textures. Inspect the composed result and rendered appearance in the receiving tool, then document any losses.")],
        [topic("reuse", "Instancing & scene scale", "Explain how repeated assets, sparse overrides, and deferred loading affect a large scene.", ["instances","pattern"], "A factory contains thousands of identical fasteners plus a few heavy machines used only in close-up. Which feature fits each case?", "Share repeated fastener data through instancing. Introduce a payload boundary for machinery detail that users can load on demand. Measure the memory and opening-time effects separately."),
         topic("adoption", "Build an adoption case", "Connect interoperability and collaboration to a measurable organizational goal. Explain the role of the Alliance for OpenUSD.", ["intro","aousd"], "Propose a two-team pilot and explain why an open standard matters to the decision.", "Name the exchange, its current rework cost, and a success measure such as fewer manual fixes. Describe AOUSD’s standardization role and test the features each participating tool implements.")]
      ])
    ]
  };
  const professional = {
    label: "Professional", code: "NCP-OUSD", name: "OpenUSD Development",
    url: official + "openusd-development-professional/",
    guide,
    duration: "120 minutes", questions: "60–70 questions",
    focus: "Author, inspect, and optimize scenes. Build tools that preserve asset data across a pipeline.",
    comparison: "Go deeper into composition (23%) and data exchange (15%). Prepare for dedicated domains on debugging, visualization, and extending USD.",
    approach: "Use a small stage and the Python or C++ API. Make a prediction, author a change, and inspect the composed result in usdview.",
    review: "Build a cell that references an arm asset twice. Offset one animation, give the cell a local look override, and export it for a partner. Reopen the delivery in a clean environment and investigate any missing dependencies.",
    reviewCheck: "Demonstrate the winning opinion and animation timing, validate the exported geometry and bindings, and explain your dependency strategy. Then use the study guide’s sample questions and answer key to revisit weak domains.",
    domains: [
      domain("modeling", "Data Modeling", 13, 8, [
        [topic("types", "Usd objects & Sdf types", "Distinguish a composed Usd property from an authored Sdf spec. Choose value types, schema attributes, relationship targets, and custom metadata.", ["stage","properties","sdf","metadata","setup"], "Inspect a mesh from the stage API. Which properties come from its schema? For an authored property, locate the contributing spec and its value type.", "Compare the stage’s property list with authored specs in its layer stack. For an attribute, inspect its declared value type. For a relationship, inspect its targets."),
         topic("mesh", "Author a mesh primvar", "Build a typed primvar and keep mesh topology and bounds consistent when editing geometry.", ["primvars","bounds"], "Give a mesh one color per face. Move some points and check the mesh bounds.", "Use uniform interpolation with one color per face, or corresponding indices for an indexed primvar. Keep counts and indices consistent with topology. Recompute any authored extent for the changed points at the affected time samples.")]
      ]),
      domain("composition", "Composition", 23, 4, [
        [topic("arc-strength", "Arcs & strength ordering", "Trace LIVERPS through local opinions, inherits, variants, relocates, references, payloads, and specializes. Inspect layer order within a layer stack.", ["liverps","tracing","refine","value"], "Predict the color when both a local property and a referenced asset author a default at the same path. Remove the local property and trace the next contributor.", "Inspect the property stack. With these simple defaults the local opinion wins first. After removing it, identify the strongest remaining authored value and the arc that introduced it."),
         topic("offset", "Retime a referenced asset", "Reuse one animation at different times using composition and layer offsets.", ["time","offset","defaultPrim"], "Place two references to the same animated arm. Delay the second motion by 12 time codes without changing the animation file.", "Put the offset on the second reference, verify its target prim or defaultPrim, then query both placements at the same stage time. Their source animation times should differ by 12 at unit scale.")],
        [topic("layering", "Workstreams & asset interfaces", "Split a large asset along ownership boundaries, expose variants deliberately, and plan how a partner will resolve its dependencies.", ["workstreams","variants","asset","pattern"], "Geometry and look teams need independent edits while the partner needs a stable asset entry point. Where do the layers and variants belong?", "Keep workstreams in separate layers composed by the asset. Put supported choices on a stable interface. Publish the dependency closure and use payloads where the consumer needs a load boundary."),
         topic("override", "Debug an instance override", "Choose an instancing strategy and determine where a property opinion can be changed.", ["nativeRefine","muting","prototype"], "One robot arm needs a different mesh color while retaining instancing. A second arm needs a structural edit on a child. Where can you author each refinement?", "For color, let the shared material read an inherited primvar and author that primvar on the instance root. For a structural change, modify the shared source, select a supported variant, or deinstance the exceptional placement before editing its descendants.")]
      ]),
      domain("aggregation", "Content Aggregation", 10, 5, [
        [topic("native-point", "Native & point instancing", "Choose between addressable scenegraph instances and compact point-instancer arrays. Plan prototype reuse and per-instance refinement.", ["instances","prototype","nativeRefine"], "Compare a cell with a few configurable arm assemblies to a tray containing thousands of fasteners. Which representation would you try first?", "Try scenegraph instances for arm assemblies that need addressable placement roots. Use a point instancer for the large population when array-based transforms and prototype indices meet the requirements."),
         topic("prototypes", "Edit a point instancer", "Add a prototype and change the visibility of individual point instances while preserving IDs and array alignment.", ["points","pointRefine"], "Add a second fastener prototype, switch a subset of instances to it, and hide one instance.", "Append the prototype target and set the chosen protoIndices entries to its index. Use stable IDs for per-instance invisibility and inspect the result after reordering the instance arrays.")]
      ]),
      domain("exchange", "Data Exchange", 15, 7, [
        [topic("mapping", "Map source data to USD", "Design a conceptual mapping for geometry, transforms, units, materials, and data with no direct USD equivalent. Decide what can survive a round trip.", ["exchange","converter","materials","formats"], "Map a source robot part and its material to USD. State which fields can be recovered after reimport and how unsupported fields will be handled.", "Specify source and destination semantics, types, units, and conversion rules. Record intentional loss or a schema extension. Choose USDA for inspecting test output or USDC for efficient binary delivery."),
         topic("roundtrip", "Validate a round trip", "Implement or extend a converter, then check an exported asset in the original digital content creation (DCC) tool.", ["exportLab","validationLab","tools"], "Export and reimport a small mesh with a material binding. Write a validation check that would catch a broken relationship or changed dimensions.", "Reopen the result in a fresh stage. Resolve the binding target, compare dimensions in a common unit, and verify geometry and key metadata. Report specific paths when the comparison fails.")]
      ]),
      domain("pipeline", "Pipeline Development", 14, 10, [
        [topic("publish", "Asset contracts & versioning", "Design a publish workflow with documented naming, asset interfaces, resolver context, and a version policy for downstream users.", ["asset","addwork","resolver"], "Two teams need different approved revisions of the same arm. How will a stable asset identifier select the correct revision?", "Document what the identifier means, how the resolver context selects a revision, where the export hook normalizes the asset, and how a consumer can reproduce a previous publish."),
         topic("delivery", "Package a portable asset", "Prepare a delivery that opens independently of a studio’s resolver, plugins, and private asset store.", ["encapsulate","defaultPrim","tools"], "Deliver an arm assembly to a partner. Decide whether to preserve the layer structure or flatten the composed stage, then verify the resulting files.", "Evaluate which edits and variants the partner needs. Flattening can bake selected composition results while texture paths can still be external. Repath or package dependencies, then reopen from a clean location.")]
      ]),
      domain("debugging", "Debugging and Troubleshooting", 11, 9, [
        [topic("introspect", "Inspect opinions & paths", "Use usdview, layer muting, and property stacks to separate a composition error from an asset-resolution or rendering issue.", ["muting","traversal","stack","resolver"], "A referenced arm is missing and a second arm has the wrong color. Which evidence would you collect for each?", "Check file resolution, target prim, payload state, and diagnostics for the missing asset. For the color, trace the authored value or binding to its contributing specs and inspect the render configuration."),
         topic("profile", "Profile a slow edit", "Select a diagnostic or profiling tool for load time, change processing, and memory. Recognize when batching low-level edits helps.", ["perf","changes","tools"], "A tool authors thousands of Sdf specs and triggers repeated recomposition. How would you test a fix?", "Measure a baseline using Trace or diagnostic output. Batch compatible Sdf edits in SdfChangeBlock, query the stage after the block closes, then compare time and memory. Use TfDebug or allocation tracking when investigating specific causes.")]
      ]),
      domain("visualization", "Visualization", 8, 11, [
        [topic("render", "Geometry, cameras & lights", "Connect UsdGeom, UsdLux, and UsdShade to what a renderer displays. Inspect purpose, visibility, light settings, and material bindings.", ["lights","hydra","shading"], "A mesh exists on the stage but disappears in one render. Which authored and renderer settings would you inspect?", "Check inherited visibility, purpose and purpose filters, camera framing, material binding, and light settings. Reproduce the discrepancy with a minimal scene in the intended renderer."),
         topic("shader", "Bind a primvar-driven material", "Build a UsdPreviewSurface network that reads mesh primvars and binds to the intended geometry.", ["primvars","shading","preview"], "Make one reusable material display per-face colors from a mesh. How would you distinguish a shader error from a binding error?", "Bind the material, test a constant diffuse color first, then connect a matching primvar reader to diffuseColor. Verify the reader name, type, interpolation, and shader connections in the target renderer.")]
      ]),
      domain("customizing", "Customizing USD", 6, 6, [
        [topic("plugins", "Schemas & plugin choices", "Choose an extension point for a data contract, a file format, asset resolution, or procedural Hydra scene data. Review custom model kinds and variant fallbacks.", ["schema","kinds","filePlugin","resolver"], "A studio needs a tracking property, a proprietary file reader, a versioned asset identifier, and procedural render geometry. Which extension fits each?", "Build OpenUSD with the required dependencies and match plugin binaries to that build. Use a schema for a reusable data contract, an Sdf file-format plugin for the reader, Ar for resolving identifiers, and a Hydra scene-index plugin for procedural render data. Review fallback and kind registration separately."),
         topic("register", "Generate & register a schema", "Define an applied API schema, generate its artifacts, and verify plugin discovery in a clean environment.", ["custom","genSchema"], "Give existing robot parts a reusable inspection field. Generate or register an API schema and confirm a fresh process can discover and apply it.", "Check the schema definition and plugInfo registration, plugin search path, and compatible build configuration. Apply the API and inspect its declared attributes and fallbacks on an existing typed prim.")]
      ])
    ]
  };
  window.OpenUSDCurriculum = {learn, refs, tracks: {associate, professional}};
})();

