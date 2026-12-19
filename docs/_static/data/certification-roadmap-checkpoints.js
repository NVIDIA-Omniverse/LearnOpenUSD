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
// Numbered IDs follow the exam guides. Supplements and mixed-domain exercises
// have independent IDs so study progress survives edits to titles or readings.
(() => {
  "use strict";
  const { refs, tracks } = window.OpenUSDCurriculum;
  Object.assign(refs, {
    "buildUSD": [
      "OpenUSD · Build with custom dependencies",
      "https://github.com/PixarAnimationStudios/OpenUSD/blob/release/BUILDING.md#building-with-cmake"
    ],
    "pluginRegistry": [
      "OpenUSD · Plugin discovery and loading",
      "https://openusd.org/release/api/class_plug_registry.html"
    ],
    "kindRegistry": [
      "OpenUSD · Declaring and querying custom kinds",
      "https://openusd.org/release/api/kind_page_front.html"
    ],
    "hydraSceneIndex": [
      "OpenUSD · Build a Hydra scene index",
      "https://openusd.org/release/api/_page__hydra__getting__started__guide.html"
    ],
    "resolverMemory": [
      "OpenUSD · ArInMemoryAsset",
      "https://openusd.org/release/api/class_ar_in_memory_asset.html"
    ],
    "primEdit": [
      "OpenUSD · UsdPrim and RemoveProperty",
      "https://openusd.org/release/api/class_usd_prim.html"
    ],
    "bindingAPI": [
      "OpenUSD · Material binding and resolution",
      "https://openusd.org/release/api/class_usd_shade_material_binding_a_p_i.html"
    ],
    "primvarAPI": [
      "OpenUSD · Primvar authoring and inheritance",
      "https://openusd.org/release/api/class_usd_geom_primvars_a_p_i.html"
    ],
    "proGltf": [
      "Khronos · glTF 2.0 specification",
      "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html"
    ],
    "proLayerConvert": [
      "OpenUSD · Converting Between Layer Formats",
      "https://openusd.org/release/tut_converting_between_layer_formats.html"
    ],
    "proMayaImport": [
      "Autodesk · Maya USD import and export extension points",
      "https://github.com/Autodesk/maya-usd/blob/dev/lib/mayaUsd/commands/Readme.md"
    ],
    "proMeshApi": [
      "OpenUSD · Mesh topology validation",
      "https://openusd.org/release/api/class_usd_geom_mesh.html"
    ],
    "proPrimvarApi": [
      "OpenUSD · Primvar values and interpolation",
      "https://openusd.org/release/api/class_usd_geom_primvar.html"
    ],
    "proObjectData": [
      "OpenUSD · Metadata and customData on scene objects",
      "https://openusd.org/release/api/class_usd_object.html"
    ],
    "proImageable": [
      "OpenUSD · Computing inherited visibility",
      "https://openusd.org/release/api/class_usd_geom_imageable.html"
    ],
    "proTrace": [
      "OpenUSD · Trace instrumentation and reporting",
      "https://openusd.org/release/api/trace_page_front.html"
    ],
    "proDiagnostic": [
      "OpenUSD · Collecting diagnostic messages",
      "https://openusd.org/release/api/class_usd_utils_coalescing_diagnostic_delegate.html"
    ],
    "proTfDebug": [
      "OpenUSD · TfDebug symbols",
      "https://openusd.org/release/api/class_tf_debug.html"
    ],
    "proSdfAsset": [
      "OpenUSD · Authored and resolved asset paths",
      "https://openusd.org/release/api/class_sdf_asset_path.html"
    ],
    "deliveryLab": [
      "Exercise · Deliver an editable asset",
      "data-exchange/asset-validation/portable-delivery.html"
    ],
    "modifyPaths": [
      "OpenUSD · UsdUtilsModifyAssetPaths",
      "https://openusd.org/25.11/api/dependencies_8h.html"
    ],
    "localizeAsset": [
      "OpenUSD · UsdUtilsLocalizeAsset",
      "https://openusd.org/25.11/api/localize_asset_8h.html"
    ],
    "flattenStack": [
      "OpenUSD · UsdUtilsFlattenLayerStack",
      "https://openusd.org/25.11/api/flatten_layer_stack_8h.html"
    ],
    "geometryLab": [
      "Exercise · Convert geometry for glTF",
      "data-exchange/data-transformation/geometry-conversion.html"
    ],
    "normalTransform": [
      "GPU Gems · Transforming normals",
      "https://developer.nvidia.com/gpugems/gpugems/part-vi-beyond-triangles/chapter-42-deformers"
    ],
    "roundTripFields": [
      "Round-trip data exchange",
      "data-exchange/data-transformation/what-is-data-transformation.html#round-trip-data-exchange"
    ],
    "retimingLab": [
      "Exercise · Retime and inspect an animated asset",
      "beyond-basics/retiming-and-bounds.html"
    ],
    "scaleOffsets": [
      "OpenUSD · Time code scaling and offsets",
      "https://openusd.org/release/user_guides/time_and_animated_values.html#configuring-timecode-scaling-and-offsets-using-layeroffsets"
    ],
    "populationLab": [
      "Exercise · Find a missing prim",
      "creating-composition-arcs/inspect-population.html"
    ],
    "stageAPI": [
      "OpenUSD · Population masks and load rules",
      "https://openusd.org/release/api/class_usd_stage.html"
    ],
    "compositionQuery": [
      "OpenUSD · Query composition arcs",
      "https://openusd.org/release/api/class_usd_prim_composition_query.html"
    ],
    "introducingLayer": [
      "OpenUSD · GetIntroducingLayer",
      "https://openusd.org/release/api/class_usd_prim_composition_query_arc.html"
    ],
    "resolutionLab": [
      "Exercise · Trace asset resolution",
      "beyond-basics/asset-resolution.html"
    ],
    "pluginLab": [
      "Exercise · Diagnose plug-in compatibility",
      "beyond-basics/asset-resolution.html#diagnose-a-plug-in-that-fails-to-load"
    ],
    "arResolver": [
      "OpenUSD · ArResolver",
      "https://openusd.org/release/api/class_ar_resolver.html"
    ],
    "assetAnchor": [
      "NVIDIA · Asset structure and anchoring",
      "https://docs.omniverse.nvidia.com/usd/latest/learn-openusd/independent/asset-structure-principles.html"
    ],
    "materialLab": [
      "Example · Override roughness through a material input",
      "scene-description-blueprints/materials-shaders.html#example-5-override-roughness-through-a-material-input"
    ],
    "interfaceInput": [
      "OpenUSD · UsdShade interface connections",
      "https://openusd.org/release/api/usd_shade_page_front.html#UsdShadeResolvingInterface"
    ]
  });
  const checkpoints = {
    "associate": {
      "fundamentals": [
        {
          "objective": "1.1",
          "topic": "scene-model",
          "title": "Trace one property to its layer",
          "read": [
            "stage",
            "layers",
            "properties"
          ],
          "task": "The root depot.usda sublayers layout.usda and inspection.usda. Layout defines /Depot/Crane. Inspection authors only its inspection:status attribute. Sketch the stage, the contributing layers, the prim path and the property path. Predict what disappears when inspection.usda is muted.",
          "success": "The composed stage contains one /Depot/Crane prim. Inspection contributes /Depot/Crane.inspection:status. Muting that layer removes its authored status. The prim remains because layout still defines it.",
          "page": 7,
          "questions": [
            [
              "P01",
              27
            ]
          ]
        },
        {
          "objective": "1.2",
          "topic": "properties",
          "title": "Choose a value or a target",
          "read": [
            "properties",
            "rel"
          ],
          "task": "A signal head needs a brightness value and a link to the circuit prim that powers it. Choose a property category for each. If the signal and circuit are both inside a referenced SignalUnit asset, predict where the circuit target points when the unit is placed a second time.",
          "success": "Brightness is a typed numeric attribute. The circuit link is a relationship to a prim. A target inside the referenced subtree maps into each placement’s namespace. Storing the circuit’s path as arbitrary text would lose that relationship behavior.",
          "page": 8,
          "questions": [
            [
              "P02",
              27
            ],
            [
              "P20",
              31
            ]
          ]
        },
        {
          "objective": "1.3",
          "topic": "format",
          "title": "Audit a delivery package",
          "read": [
            "formats"
          ],
          "task": "A supplier sends crane.usd and a separate texture, then asks you to hand over one USDZ file for a tablet viewer. List what you can infer from the .usd extension, what must go into the package, and how you would release a corrected texture.",
          "success": "The .usd extension permits text or binary layer data. Identify the entry layer and collect the texture and other required dependencies with resolvable paths. Update the working sources, regenerate the package, and test it in the tablet viewer on a clean device.",
          "page": 8,
          "questions": [
            [
              "P03",
              27
            ]
          ]
        },
        {
          "objective": "1.4",
          "topic": "behavior",
          "title": "Test an animation handoff",
          "read": [
            "schema",
            "time",
            "intro"
          ],
          "task": "A source tool bakes 24 frames of a crane boom’s motion into transform samples. The contract asks for both timed playback and editable procedural controls. Write a separate acceptance test for each request.",
          "success": "Check the boom’s transforms at named times in the receiving player. For editable controls, ask the receiving authoring tool to change the rig parameter and regenerate the motion. Successful playback establishes sampled motion only. The editable rig needs a supported representation or a separate handoff.",
          "page": 9,
          "questions": [
            [
              "P04",
              28
            ],
            [
              "P19",
              31
            ]
          ]
        },
        {
          "objective": "1.5",
          "topic": "properties",
          "title": "Keep the mesh type when adding collision",
          "read": [
            "schema",
            "physics"
          ],
          "task": "A conveyor panel already has a Mesh prim with working material bindings. The physics team needs its surface to participate in collisions. Name the typed schema to retain, the API schema to apply, and a check for the visualization team.",
          "success": "Retain UsdGeomMesh and apply UsdPhysicsCollisionAPI on appropriate geometry. Confirm that topology and material bindings still render, then verify collision behavior in the chosen physics engine.",
          "page": 9,
          "questions": [
            [
              "P04",
              28
            ],
            [
              "P19",
              31
            ]
          ]
        },
        {
          "objective": "1.6",
          "topic": "properties",
          "title": "Predict values at default and numeric time",
          "read": [
            "time",
            "value"
          ],
          "task": "A single layer gives a float speed attribute a default of 12 and samples of 2 at time 0 and 10 at time 4. There are no other opinions. Calculate the default-time value and the value at time 1 for linear and held interpolation.",
          "success": "A default-time query returns 12. Linear interpolation at time 1 returns 4, one quarter of the way from 2 to 10. Held interpolation returns 2.",
          "page": 10,
          "questions": [
            [
              "P02",
              27
            ],
            [
              "P22",
              32
            ]
          ]
        },
        {
          "objective": "1.7",
          "topic": "properties",
          "title": "Classify metadata and sampled measurements",
          "read": [
            "metadata",
            "time"
          ],
          "task": "An inspection asset has a fixed documentation string, a project-owned reviewer tag, and a vibration reading captured each frame. Assign a storage location to all three and identify which field can vary with time.",
          "success": "Use documentation metadata for the description and agreed keys in prim customData for the reviewer tag. Store vibration as a typed, time-sampled attribute with agreed units. The tag records a reviewer; the approval system enforces sign-off.",
          "page": 10,
          "questions": [
            [
              "P02",
              27
            ]
          ]
        },
        {
          "objective": "S1",
          "topic": "scene-model",
          "title": "Reconcile units at the assembly boundary",
          "read": [
            "units",
            "exchange"
          ],
          "task": "A rail is 750 units long in a millimeter-based source. It is referenced with identity transforms into a meter-based review stage. Predict its interpreted length, propose one conversion point, and write an acceptance measurement for the exported result.",
          "success": "Without correction, it spans 750 meters. The intended length is 0.75 meters. Convert at extraction or apply a 0.001 scale at assembly, then measure 0.75 meters in the receiving tool. Record the chosen boundary so a later export does not scale it twice.",
          "page": 20,
          "questions": [
            [
              "P17",
              31
            ],
            [
              "P19",
              31
            ]
          ]
        },
        {
          "objective": "review-fundamentals",
          "topic": null,
          "title": "Read the two-arm workcell",
          "read": [
            "metadata",
            "time",
            "rel",
            "shading"
          ],
          "task": "Open the four layers in a text editor. Find a stage-wide unit, an attribute with time samples, a relationship target and a custom inspection field. A reviewer says the blue inspection finish proves the plate renders blue. Which evidence would settle that claim?",
          "success": "The cell declares one meter per unit. motion.usda samples the Tool rotation, and geometry.usda binds the plate to a material. ArmA’s blue inspection:finish is a custom token. The bound preview shader has a gray diffuse input, and the mesh carries a separate green displayColor. Name the renderer and inspect which input it uses.",
          "page": 7,
          "retry": [
            "1.2",
            "1.4",
            "1.7"
          ],
          "sample": {
            "label": "Try workbook questions P01–P04",
            "page": 27,
            "answers": 33
          },
          "kit": true
        }
      ],
      "assembly": [
        {
          "objective": "2.1",
          "topic": "asset-arcs",
          "title": "Label the composition mechanisms",
          "read": [
            "arcs",
            "refpay",
            "variants"
          ],
          "task": "On a depot diagram, label the mechanism for each requirement: combine edits at shared paths, place a signal under a new path, select a named signal-head design, and load its interior on demand.",
          "success": "Use sublayers for edits at compatible paths, a reference for placement, a variant set for named designs, and a payload for the interior. Identify which requirement controls loading and which controls selection.",
          "page": 11,
          "questions": [
            [
              "P06",
              28
            ],
            [
              "P07",
              28
            ]
          ]
        },
        {
          "objective": "2.2",
          "topic": "strength",
          "title": "Predict the winning opinion twice",
          "read": [
            "liverps",
            "value"
          ],
          "task": "In a simple stack, the root sets a gate’s width to 3. Its first sublayer sets 2 and its second sets 4. All three are defaults on the same property. Predict the width before and after removing the root opinion. Would resaving the second sublayer change it?",
          "success": "The width is 3 with the root value and 2 after it is removed. The first listed sublayer is stronger than the second in this stack. File modification time has no effect on that order.",
          "page": 11,
          "questions": [
            [
              "P05",
              28
            ]
          ]
        },
        {
          "objective": "2.3",
          "topic": "asset-arcs",
          "title": "Assemble one source at two paths",
          "read": [
            "refpay",
            "workstreams"
          ],
          "task": "One door asset has root /Door. A concourse needs it under /Concourse/East and /Concourse/West with independent positions. A review team also needs to mark both doors at those scene paths. Sketch where each arc and each opinion belongs.",
          "success": "Reference the same door asset onto the two placement prims. Author their transforms in the concourse layout contribution. Add a review sublayer with sparse annotations targeting the established placement paths. Simply sublayering the source twice would not create those two placements.",
          "page": 12,
          "questions": [
            [
              "P06",
              28
            ],
            [
              "P07",
              28
            ]
          ]
        },
        {
          "objective": "2.4",
          "topic": "load",
          "title": "Specify a payload load policy",
          "read": [
            "refpay",
            "pattern"
          ],
          "task": "A ventilation unit stores its part number and detailed fan blades inside a payload. The asset root exists outside the payload. Inspectors open the depot with payloads unloaded. Predict what the parts list sees, then redesign the interface.",
          "success": "The root remains, while the part number and blade geometry contributed only by the payload are unavailable. Publish the part number on the lightweight interface, retain blades behind the payload, and test the list with detail both loaded and unloaded.",
          "page": 12,
          "questions": [
            [
              "P06",
              28
            ]
          ]
        },
        {
          "objective": "2.5",
          "topic": "missing",
          "title": "Resolve a cross-team editing conflict",
          "read": [
            "workstreams",
            "muting"
          ],
          "task": "An approved layout places a station sign at x=5. A look-development layer also sets its translation to x=0 and is stronger. The look artist needs only to change its material. Choose the smallest edit and two checks before publishing.",
          "success": "Remove the unintended translation opinion from the look-development layer while retaining its material change. Verify the composed translation is 5 and the new material is visible. Confirm the layout source still contains its approved placement.",
          "page": 12,
          "questions": [
            [
              "P09",
              29
            ]
          ]
        },
        {
          "objective": "2.6",
          "topic": "strength",
          "title": "Design alternatives with shared parts",
          "read": [
            "variants",
            "asset"
          ],
          "task": "A crossing signal has two lamp arrangements and the same housing in both. Sketch a variant set, its two selections, and the location of the housing. Describe what changing the selection should preserve.",
          "success": "Keep the housing on a common path outside the alternatives. Put arrangement-specific lamp data in named variants of one set. Switching should change the lamps while preserving the housing path and downstream relationships to it.",
          "page": 13,
          "questions": [
            [
              "P07",
              28
            ]
          ]
        },
        {
          "objective": "2.7",
          "topic": "missing",
          "title": "Find the cause of a silent edit",
          "read": [
            "muting",
            "value",
            "liverps"
          ],
          "task": "A reviewer changes the red finish variant of a signal. The source layer contains the change and participates in the stage, but the placement selects the blue finish. Design a short diagnostic test before anyone changes layer order.",
          "success": "Record the placement path and selected variant. On a disposable review layer, select red and inspect the finish. If the edit appears only under red, the existing selection explains the result. Restore blue, then ask which configuration should ship.",
          "page": 13,
          "questions": [
            [
              "P08",
              29
            ]
          ]
        },
        {
          "objective": "review-assembly",
          "topic": null,
          "title": "Predict what loads and which edit wins",
          "read": [
            "refpay",
            "pattern",
            "tracing"
          ],
          "task": "A reviewer opens cell.usda with payloads unloaded. Predict whether ArmA’s serial and plate are available. Next, the supplier changes the shared finish in arm.usda from gray to orange. Predict the two placements’ finish values after reopening. Sketch the dependency behind each answer.",
          "success": "The arm root exposes serial RA-01 before loading. Loading the payload brings in its plate. ArmA stays blue because the assembly authors a local opinion. ArmB picks up orange through its reference. Identify the load boundary at the payload and the winning ArmA opinion in cell.usda.",
          "page": 11,
          "retry": [
            "2.2",
            "2.3",
            "2.4"
          ],
          "sample": {
            "label": "Try workbook questions P05–P08",
            "page": 28,
            "answers": 34
          },
          "kit": true
        }
      ],
      "architecture": [
        {
          "objective": "3.1",
          "topic": "workstreams",
          "title": "Assign authoring ownership",
          "read": [
            "workstreams"
          ],
          "task": "A platform has layout, accessibility and signage workstreams. Make a small ownership table showing the paths or properties each may author and one prohibited overlap.",
          "success": "Layout owns placements. Accessibility owns clearance annotations or relationships at stable targets. Signage owns sign content. Specify, for example, that signage should not author platform transforms, and identify who reviews an exception.",
          "page": 14,
          "questions": [
            [
              "P09",
              29
            ]
          ]
        },
        {
          "objective": "3.2",
          "topic": "workstreams",
          "title": "Diagram a failed handoff",
          "read": [
            "exchange",
            "validate"
          ],
          "task": "The CAD team exports a lift to a visualization team. A missing texture blocks approval. Draw the producer, versioned artifacts, consumer, validation point and return path so the failure reaches the correct owner.",
          "success": "Show source revision → export candidate and dependencies → clean-environment validation → viewer approval. A missing source texture goes to the asset owner; a valid texture omitted during export goes to the converter owner. Record the revised candidate used for retest.",
          "page": 14,
          "questions": [
            [
              "P10",
              29
            ]
          ]
        },
        {
          "objective": "3.3",
          "topic": "handoff",
          "title": "Separate display names from stable paths",
          "read": [
            "asset",
            "rel"
          ],
          "task": "A published assembly exposes /Platform/Gate17, with three downstream relationships to that path. The operations team wants the displayed name “North entrance.” Propose a change and explain when a migration is needed.",
          "success": "Retain the public prim path and change an agreed display label if presentation is the only requirement. If the path itself must change, enumerate all three dependent targets and downstream overrides, migrate them, and reopen the assembly to check each target.",
          "page": 14,
          "questions": [
            [
              "P11",
              29
            ]
          ]
        },
        {
          "objective": "3.4",
          "topic": "handoff",
          "title": "Reproduce an approved review",
          "read": [
            "asset",
            "workstreams"
          ],
          "task": "On Monday, layout r5 uses gate r7 and sign texture r2. On Friday, an alias resolves the gate to r8. Write the minimum release record needed to reproduce Monday’s geometry and appearance and to trial Friday’s gate separately.",
          "success": "Pin layout r5, gate r7, texture r2 and other resolved dependencies with their resolver context or equivalent mapping. Use a separate candidate record for gate r8, compare it against the approved set, and promote only after validation.",
          "page": 15,
          "questions": [
            [
              "P10",
              29
            ],
            [
              "P21",
              32
            ]
          ]
        },
        {
          "objective": "3.5",
          "topic": "extension",
          "title": "Choose a shared data contract",
          "read": [
            "custom",
            "schema"
          ],
          "task": "Two maintenance tools need an inspection interval on meshes and cameras. One sends a string such as “weekly”; the other expects seconds. Design a pilot field and describe what would justify an applied API schema.",
          "success": "First agree on a namespaced field, numeric type, time unit and meaning. A custom attribute can pilot the exchange. Repeated use across prim types and applications can justify an applied API schema with declared properties and consumer tests.",
          "page": 15,
          "questions": [
            [
              "P04",
              28
            ]
          ]
        },
        {
          "objective": "3.6",
          "topic": "handoff",
          "title": "Trace a revision through dependent teams",
          "read": [
            "asset",
            "validate"
          ],
          "task": "A gate mesh is revised after a clearance check and a material review. Its public path stays the same, but the mesh dimensions and face assignments change. Identify which approvals to revisit and what evidence each owner needs.",
          "success": "Recheck clearance against the revised world-space dimensions. Reopen the material review and inspect the face subsets or bindings on the new topology. Record the mesh revision alongside both results before accepting it downstream.",
          "page": 15,
          "questions": [
            [
              "P11",
              29
            ],
            [
              "P21",
              32
            ]
          ]
        },
        {
          "objective": "3.7",
          "topic": "handoff",
          "title": "Write an asset acceptance contract",
          "read": [
            "asset",
            "units",
            "validate"
          ],
          "task": "A vendor will deliver a replaceable camera mast. Write four pass/fail checks that two teams can run from the same delivery in independent environments.",
          "success": "For example, resolve the agreed entry prim and mounting path, measure a declared one-meter span, confirm the expected up axis, and resolve every required texture or payload on a clean machine. Record the delivery revision and expected result for each check.",
          "page": 16,
          "questions": [
            [
              "P12",
              30
            ],
            [
              "P17",
              31
            ],
            [
              "P24",
              32
            ]
          ]
        },
        {
          "objective": "3.8",
          "topic": "bottleneck",
          "title": "Match an intervention to a measured delay",
          "read": [
            "instances",
            "refpay",
            "validate"
          ],
          "task": "A review takes 50 minutes in an approval queue and 4 seconds to open. A second scene takes 90 seconds to open because it loads internal machinery that reviewers never inspect. Choose one intervention and one measurement for each case.",
          "success": "Assign review ownership or change the approval process for the first case, then measure queue time. Trial a payload boundary and selective loading for the second, then compare opening times on the same scene, machine and load policy.",
          "page": 16,
          "questions": [
            [
              "P15",
              30
            ],
            [
              "P23",
              32
            ]
          ]
        },
        {
          "objective": "S2",
          "topic": "handoff",
          "title": "Check that an override still means the same thing",
          "read": [
            "asset",
            "workstreams",
            "validate"
          ],
          "task": "A platform revision retains /Platform/Panel and its material slot, but renumbers panel faces. An old per-face stripe still resolves. Decide what to compare before accepting the new revision and what to do if the stripe moves.",
          "success": "Compose both revisions with the same downstream opinions. Compare which physical faces receive the stripe in each result, along with their bindings. If the stripe moves, migrate the assignment with its owner and keep the previous revision reproducible.",
          "page": 21,
          "questions": [
            [
              "P21",
              32
            ]
          ]
        },
        {
          "objective": "review-architecture",
          "topic": null,
          "title": "Review a supplier’s proposed path change",
          "read": [
            "asset",
            "workstreams",
            "validate"
          ],
          "task": "The geometry team proposes renaming Tool to Head in geometry.usda. Motion still targets Tool, and a downstream inspection procedure looks up Tool/Plate. Draw the two broken dependencies. Give the teams an acceptance test and a way to recover before approving the update.",
          "success": "The renamed geometry can appear under Head while the rotation opinion remains on Tool. The inspection path also misses the plate. Identify an owner for each path, retain the published interface or coordinate a versioned migration, and test both the moving plate and its inspection path in a consuming cell. Keep the prior approved revision available.",
          "page": 14,
          "retry": [
            "3.2",
            "3.6",
            "S2"
          ],
          "sample": {
            "label": "Try workbook questions P09–P12",
            "page": 29,
            "answers": 35
          },
          "kit": true
        }
      ],
      "ecosystem": [
        {
          "objective": "4.1",
          "topic": "adoption",
          "title": "Explain value to two stakeholders",
          "read": [
            "intro",
            "workstreams"
          ],
          "task": "A layout change currently makes the review team rebuild three station scenes. Explain one potential benefit to the project manager and a different one to the artist. Name the evidence each could use to judge it.",
          "success": "For the manager, compare rework hours per approved revision before and after reuse. For the artist, verify a layout update reaches all three assemblies while local look approvals survive. State the reliance on stable paths and compatible tools.",
          "page": 17,
          "questions": [
            [
              "P16",
              30
            ]
          ]
        },
        {
          "objective": "4.2",
          "topic": "hydra",
          "title": "Place Hydra in the render path",
          "read": [
            "hydra"
          ],
          "task": "A scene contains a UsdLux light and a bound material. Diagram how a Hydra-enabled viewer turns that scene into an image. Identify who would investigate a shader feature supported by only one renderer.",
          "success": "Show scene data reaching Hydra through scene-facing adapters or scene indices, then a render delegate and renderer producing the image. Check the delegate and renderer’s shader support and the adapter’s translation of the material.",
          "page": 17,
          "questions": [
            [
              "P13",
              30
            ],
            [
              "P14",
              30
            ]
          ]
        },
        {
          "objective": "4.3",
          "topic": "hydra",
          "title": "Define two visualization acceptance tests",
          "read": [
            "hydra",
            "validate"
          ],
          "task": "An interactive depot walk-through needs smooth navigation. An offline safety-review still needs reproducible visibility of warning strips. Write one test for each and name settings to record before comparing their images.",
          "success": "Time playback or interaction on a fixed camera path and representative hardware. Inspect the offline frame at an agreed camera and resolution. Record lighting, exposure, color management, renderer and scene state so differences are interpretable.",
          "page": 17,
          "questions": [
            [
              "P13",
              30
            ],
            [
              "P14",
              30
            ]
          ]
        },
        {
          "objective": "4.4",
          "topic": "compatibility",
          "title": "Test what survives export",
          "read": [
            "exchange",
            "variants",
            "custom"
          ],
          "task": "A tool imports a red/blue gate variant set and a maintenance tag. Its exported file looks correct in the currently selected red variant. Write a two-part test for the receiving tool.",
          "success": "Reopen the exported file, enumerate and switch both variants, and inspect the maintenance tag’s type and value. Report variant editability and tag preservation separately. A flattened delivery may retain the selected appearance while dropping the choice.",
          "page": 18,
          "questions": [
            [
              "P12",
              30
            ],
            [
              "P14",
              30
            ],
            [
              "P24",
              32
            ]
          ]
        },
        {
          "objective": "4.5",
          "topic": "compatibility",
          "title": "Map what two consumers can reuse",
          "read": [
            "exchange",
            "schema"
          ],
          "task": "A source elevator has geometry, material assignments and a procedural door controller. The review tool needs appearance and timed playback. The engineering tool must edit the controller. Create a short mapping for both consumers.",
          "success": "Map geometry and materials into supported USD schemas. For review, bake the motion into timed samples and check playback. For engineering, identify a supported editable representation or provide the original controller separately. Record which edits survive each handoff.",
          "page": 18,
          "questions": [
            [
              "P12",
              30
            ],
            [
              "P18",
              31
            ],
            [
              "P24",
              32
            ]
          ]
        },
        {
          "objective": "4.6",
          "topic": "reuse",
          "title": "Plan for the exceptional instance",
          "read": [
            "instances",
            "nativeRefine"
          ],
          "task": "There are 300 structurally identical benches with different transforms. One needs a missing slat and five need different root positions. Decide which edits can preserve ordinary scenegraph sharing and how to handle the exception.",
          "success": "Keep the five transforms on the instance roots. For the missing slat, use a supported source variant or deinstance the exceptional bench before editing descendants. Compare memory and editing behavior for the resulting groups.",
          "page": 19,
          "questions": [
            [
              "P15",
              30
            ],
            [
              "P23",
              32
            ]
          ]
        },
        {
          "objective": "4.7",
          "topic": "adoption",
          "title": "Set a measurable pilot decision",
          "read": [
            "intro",
            "validate"
          ],
          "task": "A depot team has 10 representative handoffs. The median takes 6 hours and 3 require manual repair. Set a pilot acceptance rule, pick a comparison method, and explain how to treat a faster delivery that loses maintenance tags.",
          "success": "Use the same assets and comparable inputs in both workflows. An example target is median time under 4 hours, at most one repair, and every required tag preserved. Treat data loss as a failed acceptance condition and record integration costs before expansion.",
          "page": 19,
          "questions": [
            [
              "P16",
              30
            ]
          ]
        },
        {
          "objective": "4.8",
          "topic": "adoption",
          "title": "Find the right owner for an interoperability issue",
          "read": [
            "aousd",
            "intro"
          ],
          "task": "A team finds an ambiguity in the meaning of a common data field and a separate bug in one vendor’s importer. State where to raise each issue and what to include so others can reproduce it.",
          "success": "Bring the specification question to the relevant AOUSD standards forum or working group. Report the importer behavior to the implementation’s maintainer with tool versions, a minimal asset and expected versus observed behavior. Preserve the test for future releases.",
          "page": 19,
          "questions": [
            [
              "P14",
              30
            ],
            [
              "P16",
              30
            ]
          ]
        },
        {
          "objective": "S3",
          "topic": "reuse",
          "title": "Combine loading, reuse and sparse placement edits",
          "read": [
            "pattern",
            "instances",
            "workstreams"
          ],
          "task": "A depot layout repeats 500 equipment cabinets. Only 10 interiors are needed this morning, and 2 cabinets must move for a review. Specify three independent choices for structure, loading and authoring, then name two measurements.",
          "success": "Share compatible cabinet structure through instancing. Put optional interiors behind payloads and select a load policy for the required subset, accounting for the asset’s instancing layout. Put the two placement overrides on their roots in the review layer. Measure opening time and memory for the same review task.",
          "page": 22,
          "questions": [
            [
              "P15",
              30
            ],
            [
              "P23",
              32
            ]
          ]
        },
        {
          "objective": "review-ecosystem",
          "topic": null,
          "title": "Decide whether to expand a pilot",
          "read": [
            "hydra",
            "exchange",
            "validate"
          ],
          "task": "In a 20-asset pilot, manual handoff repairs fell from six to two. The interactive and offline viewers both open all assets, but one approved coating renders incorrectly offline. Give the producer a recommendation, an acceptance criterion, and an owner for the next test.",
          "success": "Repairs fell by four per batch, about 67% relative to baseline. State a release criterion for the coating and compare its material network and renderer support under a controlled view. Assign the viewer or integration owner to reproduce it. The repair count alone cannot establish visual fidelity.",
          "page": 17,
          "retry": [
            "4.3",
            "4.7",
            "4.8"
          ],
          "sample": {
            "label": "Try workbook questions P13–P16",
            "page": 30,
            "answers": 36
          },
          "kit": false
        }
      ]
    },
    "professional": {
      "composition": [
        {
          "objective": "1.1",
          "topic": "arc-strength",
          "title": "Change which layer wins",
          "read": [
            "tracing",
            "stack"
          ],
          "task": "Author calibration values of 2 and 5 on the same attribute in two sublayers. Predict the result, swap their order, and reopen the stage.",
          "success": "The composed value changes from the first layer’s value to the other one. The property stack identifies the new strongest spec. Both source layers still contain their original values.",
          "page": 4
        },
        {
          "objective": "1.2",
          "topic": "override",
          "title": "Choose how to instance three populations",
          "read": [
            "instances",
            "points",
            "prototype"
          ],
          "task": "Compare an individually edited tool, twelve addressable robot assemblies, and 50,000 bolts positioned from arrays. Build a two-placement sample of each representation you choose.",
          "success": "A tool can take independent child edits, robot placements have named roots that share a prototype, and bolts are selected by point-instancer indices or IDs. Explain which editing requirement would change each choice.",
          "page": 4
        },
        {
          "objective": "1.3",
          "topic": "layering",
          "title": "Compare three ways to assemble a scene",
          "read": [
            "populationLab",
            "refpay",
            "workstreams",
            "pattern",
            "stageAPI"
          ],
          "task": "Build a cell with a lighting sublayer, two tool references and detail behind a payload. Compare a population mask, deferred loading and pruning one tool during traversal.",
          "success": "Locate the lighting opinions and both tool placements. Show which detail prims appear after loading, which lie outside the mask and which can still be queried after pruning.",
          "page": 4
        },
        {
          "objective": "1.4",
          "topic": "offset",
          "title": "Delay one copy of an animation",
          "read": [
            "retimingLab",
            "offset",
            "time",
            "scaleOffsets"
          ],
          "task": "Animate translation from 0 at time 0 to 8 at time 8. Reference it twice, delaying the second arm by 8. Then apply scale 2 and offset 4 to a reference with a stored timecode and a double.",
          "success": "At stage time 8 the original and delayed arms read 8 and 0. At time 16 the delayed arm reads 8. Show how scaling and offset affect sample times and timecode values while the double stays fixed.",
          "page": 4
        },
        {
          "objective": "1.5",
          "topic": "layering",
          "title": "Give two collaborators independent edit targets",
          "read": [
            "workstreams",
            "addwork",
            "muting"
          ],
          "task": "Plan layers for geometry and look development on /Tool. Author a geometry edit in one layer and a material binding in the other. Agree who wins if both also author displayColor.",
          "success": "Both edits appear when the root opens. Muting each work layer isolates its contribution. The documented sublayer order predicts the winning color when both layers contribute.",
          "page": 4
        },
        {
          "objective": "1.6",
          "topic": "arc-strength",
          "title": "Explain LIVERPS with a winning value",
          "read": [
            "liverps",
            "tracing"
          ],
          "task": "Give a referenced asset a rating of 1, a selected variant a rating of 2, and a local opinion a rating of 3. Explain the strength order in plain language and predict each result as you clear the two stronger opinions.",
          "success": "The composed rating goes from 3 to 2 to 1. Name the positions of local opinions, inherits, variants, relocates, references, payloads, and specializes, and show where the three contributing opinions fit.",
          "page": 4
        },
        {
          "objective": "1.7",
          "topic": "layering",
          "title": "Decide which choices belong in variants",
          "read": [
            "variants",
            "workstreams",
            "time"
          ],
          "task": "Model a tool sold with either a long or short jaw. Decide how to represent its animated opening angle and the two departments that edit it. Try switching jaw styles on a placed tool.",
          "success": "Selecting a jaw style changes the composed geometry. The opening angle varies with time samples, and each department can edit its own layer. Explain what a variant selection adds for the jaw styles.",
          "page": 4
        },
        {
          "objective": "1.8",
          "topic": "arc-strength",
          "title": "Find a missing layer opinion",
          "read": [
            "populationLab",
            "muting",
            "stack",
            "tracing",
            "compositionQuery",
            "introducingLayer"
          ],
          "task": "Reference a tool whose looks sublayer supplies roughness. Override it in the shot. Trace the reference and inspect the property stack before and after muting the looks sublayer.",
          "success": "Identify the layer and prim that introduce the reference. The supplier spec is present when overridden, absent when muted and visible again after unmuting and clearing the shot opinion.",
          "page": 4
        },
        {
          "objective": "1.9",
          "topic": "layering",
          "title": "Publish a portable asset interface",
          "read": [
            "deliveryLab",
            "asset",
            "encapsulate",
            "defaultPrim",
            "localizeAsset",
            "flattenStack"
          ],
          "task": "Publish a tool with a default prim, nested geometry, a texture and two finishes. Compare stage flattening, layer-stack flattening and localization. Move the delivery away from the source tree.",
          "success": "Reopen all three outputs and test both finishes. Reference the portable product without a prim path and verify that its geometry and texture resolve entirely inside the delivery.",
          "page": 4
        },
        {
          "objective": "1.10",
          "topic": "override",
          "title": "Remove an assembly-authored instance property",
          "read": [
            "nativeRefine",
            "primEdit",
            "stack"
          ],
          "task": "Make /Rack/A and /Rack/B instanceable references to one component. In the assembly layer only, author a custom inspectionNote on each placement root. Remove the property spec from A at that edit target.",
          "success": "A no longer exposes inspectionNote. B keeps its own note. Both roots are still instances and share the same prototype. Show the changed spec in the assembly layer.",
          "page": 4
        },
        {
          "objective": "1.11",
          "topic": "layering",
          "title": "Split a one-file asset into workstreams",
          "read": [
            "workstreams",
            "addwork",
            "encapsulate"
          ],
          "task": "Take one file containing a mesh, a material and an animation. Move their authored specs into three work layers beneath a root, preserving the public prim paths and material target.",
          "success": "The original stage and the new root agree on mesh point count, bound material path and transform at two sample times. A look artist can change the material by editing only the look layer.",
          "page": 4
        },
        {
          "objective": "review-composition",
          "topic": null,
          "title": "Trace a local override and delayed motion",
          "read": [
            "offset",
            "tracing",
            "stack"
          ],
          "task": "Predict the finish and Tool rotation at time 12 for both arms. Query them and identify the layer or reference offset responsible. In a working copy clear only ArmA’s local finish and change ArmB’s offset from +12 to +6. Reopen and predict the new values before querying again.",
          "success": "Initially ArmA is blue at 45° and ArmB is gray at 0°. Clearing the local field reveals the shared gray value. With the new offset ArmB samples source time 6 and reads 22.5° with linear interpolation. ArmA still reads 45°. The source animation and shared finish remain intact.",
          "page": 4,
          "retry": [
            "1.1",
            "1.4",
            "1.8"
          ],
          "sample": {
            "label": "Try guide questions 1–2",
            "page": 12,
            "answers": 20
          },
          "kit": true
        }
      ],
      "aggregation": [
        {
          "objective": "2.1",
          "topic": "prototypes",
          "title": "Append a point-instancer prototype",
          "read": [
            "points",
            "pointRefine"
          ],
          "task": "Create three bolts using one prototype. Append a washer as a second prototypes target and change only the middle placement’s protoIndices entry.",
          "success": "The ordered targets are bolt then washer. The indices read [0, 1, 0]. The middle placement shows a washer while all three positions remain fixed.",
          "page": 5
        },
        {
          "objective": "2.2",
          "topic": "native-point",
          "title": "Recolor one instance-proxy mesh",
          "read": [
            "nativeRefine",
            "primvarAPI",
            "shading"
          ],
          "task": "Place two instances of an asset whose mesh material reads an inherited constant color primvar. Leave that name unauthored on the mesh, then set different values on the two instance roots.",
          "success": "The mesh in each placement reports IsInstanceProxy. An inherited-primvar lookup returns the intended color for each mesh, the rendered colors differ, and both roots still share one prototype.",
          "page": 5
        },
        {
          "objective": "2.3",
          "topic": "prototypes",
          "title": "Hide point instances by stable ID",
          "read": [
            "pointRefine",
            "points"
          ],
          "task": "Populate a point instancer with explicit IDs [20, 5, 11]. Hide ID 5 with invisibleIds. Reorder the per-instance arrays together and inspect the result again.",
          "success": "Only ID 5 remains hidden after the reorder. The other two IDs remain visible, and the number of authored placements and prototypes stays the same.",
          "page": 5
        },
        {
          "objective": "2.4",
          "topic": "native-point",
          "title": "Check prototype reuse at scale",
          "read": [
            "prototype",
            "instances",
            "perf"
          ],
          "task": "Create 100 individually named placements that reference the same component, mark them instanceable, and give each a distinct placement transform. Then change geometry in the shared source and reopen the assembly.",
          "success": "All 100 roots report IsInstance, share one prototype, and retain their respective transforms. A geometry check on the first and last placements reflects the source edit.",
          "page": 5
        },
        {
          "objective": "2.5",
          "topic": "native-point",
          "title": "Remove a shared property beneath instances",
          "read": [
            "nativeRefine",
            "primEdit",
            "stack"
          ],
          "task": "Place two instanceable copies of a component. Its child mesh has a custom debugTag authored only in the source layer. Remove the tag for every placement by editing the source at its defining path, then reopen the assembly.",
          "success": "Neither instance-proxy mesh exposes debugTag. Both roots still share one prototype, and the source layer no longer contains the custom spec. Identify why the source owns this change.",
          "page": 5
        },
        {
          "objective": "review-aggregation",
          "topic": null,
          "title": "Choose a representation for mixed placements",
          "read": [
            "prototype",
            "points",
            "nativeRefine"
          ],
          "task": "A tool rack needs two individually named robot placements and 100 bolts placed from arrays. Build the robots as instanceable references and the bolts as a point instancer with explicit IDs. Hide bolt ID 17. Change the shared robot geometry once and inspect both placements.",
          "success": "Both robot roots report IsInstance and share the same prototype while retaining their placement transforms. The bolt positions and protoIndices each have 100 entries. Only ID 17 is masked. Both robots reflect the source edit. Explain how a request to edit a single robot’s child geometry would affect your design.",
          "page": 5,
          "retry": [
            "2.2",
            "2.3",
            "2.4"
          ],
          "sample": {
            "label": "Try guide question 11",
            "page": 15,
            "answers": 20
          },
          "kit": false
        }
      ],
      "customizing": [
        {
          "objective": "3.1",
          "topic": "register",
          "title": "Build and load a version-matched plug-in",
          "read": [
            "pluginLab",
            "genSchema",
            "pluginRegistry",
            "buildUSD"
          ],
          "task": "Compare two plug-in builds with the same OpenUSD release and different C++ ABI settings. Build a small schema plug-in against the host’s headers and libraries, register its plugInfo and load it in a fresh process.",
          "success": "Record the runtime version, build prefix and ABI settings. Verify metadata discovery, library loading and use of the schema on a test prim separately.",
          "page": 6
        },
        {
          "objective": "3.2",
          "topic": "plugins",
          "title": "Build OpenUSD with a supplied dependency",
          "read": [
            "pluginLab",
            "buildUSD",
            "tools"
          ],
          "task": "Start from an OpenUSD source tag and an empty build directory. Configure it to use a separately installed compatible TBB with TBB_ROOT_DIR, install to a fresh prefix, and run that installation’s usdcat on a one-prim USDA file.",
          "success": "The configuration or link output points to the supplied TBB libraries. The new usdcat prints the expected prim, and the recorded source tag, dependency prefix, and configuration reproduce the build.",
          "page": 6
        },
        {
          "objective": "3.3",
          "topic": "plugins",
          "title": "Register a domain-specific model kind",
          "read": [
            "kinds",
            "kindRegistry"
          ],
          "task": "A catalog must find inspection fixtures among ordinary components. Register inspectionFixture in plugInfo with component as its base kind. Mark one fixture with it and a second model as a plain component.",
          "success": "The registry recognizes inspectionFixture as a component. An exact-kind search selects only the fixture. Explain why a catalog query benefits from this extra classification.",
          "page": 6
        },
        {
          "objective": "3.4",
          "topic": "register",
          "title": "Define a schema for a proprietary model",
          "read": [
            "schema",
            "genSchema"
          ],
          "task": "Design an applied InspectionAPI for an existing machine-part prim. Declare a serial-number string and a double tolerance with a documented fallback. Generate and register the schema, then apply it to a mesh.",
          "success": "The mesh retains its original type, lists InspectionAPI as applied and exposes both declared types. An unedited tolerance reads the fallback. Author a different value and verify it after reopening.",
          "page": 6
        },
        {
          "objective": "3.5",
          "topic": "plugins",
          "title": "Resolve a logical asset path in two contexts",
          "read": [
            "resolutionLab",
            "resolver",
            "pluginRegistry",
            "arResolver"
          ],
          "task": "Register a resolver that maps a logical tool identifier to revision A or B using a resolver context. Give the revisions distinct serial values. Open the same referencing root in separate contexts.",
          "success": "The authored asset identifier is identical in both runs. Resolved paths identify different files and the composed tool serial matches the selected revision in each context.",
          "page": 6
        },
        {
          "objective": "3.6",
          "topic": "register",
          "title": "Round-trip nonstandard fields through a schema",
          "read": [
            "roundTripFields",
            "genSchema",
            "converter",
            "exportLab"
          ],
          "task": "Implement import and export for one proprietary part record with a serial string and tolerance in millimeters. Map the fields to a registered API schema, convert a sample to USD, edit the tolerance in USD, and export it.",
          "success": "After reimport, the original serial and edited tolerance survive with the expected types and units. The receiving prim still carries the schema and a second round-trip preserves both values.",
          "page": 6
        },
        {
          "objective": "3.7",
          "topic": "plugins",
          "title": "Generate a mesh inside a Hydra scene index",
          "read": [
            "hydra",
            "hydraSceneIndex"
          ],
          "task": "Write and register a Hydra scene-index plug-in that adds /GuideTriangle to its input. Supply mesh topology, points and triangle indices. Inspect its output in a compatible Hydra viewer and inspect the source UsdStage separately.",
          "success": "The output scene index reports a mesh at /GuideTriangle and the renderer draws one triangle. The source stage contains no prim at that path. Disabling the plug-in removes the triangle from the render.",
          "page": 6
        },
        {
          "objective": "3.8",
          "topic": "plugins",
          "title": "Generate a renderable asset in memory",
          "read": [
            "resolutionLab",
            "resolver",
            "resolverMemory",
            "arResolver"
          ],
          "task": "Write an Ar resolver for a virtual identifier ending in .usda. Resolve it to a virtual path and use its asset-opening hook to return an ArInMemoryAsset containing a valid USDA cube. Open that identifier as a stage. Describe the role of the file format after the resolver opens the bytes.",
          "success": "The stage exposes the generated Cube and a viewer using the resolver renders it. A fresh process can open the identifier with the plug-in registered and no generated geometry file on disk. Identify the component that parses USDA.",
          "page": 6
        },
        {
          "objective": "review-customizing",
          "topic": null,
          "title": "Deliver a discoverable inspection schema",
          "read": [
            "genSchema",
            "pluginRegistry",
            "schema"
          ],
          "task": "Package an applied InspectionAPI with a numeric tolerance fallback. Use a clean process to discover the plug-in, apply it to a Mesh and save. In a second process using the same installation, confirm the schema, override the tolerance and reopen. Finally run with the plug-in path absent.",
          "success": "The configured processes discover the schema, preserve Mesh as the prim type and read the fallback before any tolerance is authored. The authored override survives reopening. An isolated process without the plug-in can still inspect the raw authored attribute, but cannot obtain the custom schema definition or its unauthored fallback. Record the OpenUSD release and discovery settings.",
          "page": 6,
          "retry": [
            "3.1",
            "3.4",
            "3.6"
          ],
          "sample": {
            "label": "Try guide question 6",
            "page": 13,
            "answers": 20
          },
          "kit": false
        }
      ],
      "visualization": [
        {
          "objective": "8.1",
          "topic": "render",
          "title": "Author and inspect a mesh primvar",
          "read": [
            "primvars",
            "primvarAPI"
          ],
          "task": "On a two-face mesh, create a color3f array primvar named coating with uniform interpolation. Give the first face a red value and the second a blue value, then save and reopen the stage.",
          "success": "The primvar reports uniform interpolation, two color triples in face order, and the expected type. Explain how the expected array length changes if the mesh gains another face.",
          "page": 11
        },
        {
          "objective": "8.2",
          "topic": "shader",
          "title": "Assign a preview material for a look review",
          "read": [
            "materialLab",
            "shading",
            "preview",
            "interfaceInput"
          ],
          "task": "Bind a red UsdPreviewSurface material to a sphere. Connect roughness to a material input with a value of 0.2. Override it to 0.8 in a stronger layer and render under identical lighting.",
          "success": "The sphere stays red and the highlight softens. Trace the bound surface to the shader and roughness to the material input. The stronger layer has no shader spec.",
          "page": 11
        },
        {
          "objective": "8.3",
          "topic": "render",
          "title": "Resolve a mesh’s effective material binding",
          "read": [
            "shading",
            "bindingAPI"
          ],
          "task": "Create two meshes under a common parent. Bind a gray material at the parent with default strength, then apply MaterialBindingAPI and bind an orange material directly on one mesh.",
          "success": "ComputeBoundMaterial resolves orange on the directly bound mesh and gray on its sibling. Removing the mesh’s binding makes both inherit gray.",
          "page": 11
        },
        {
          "objective": "8.4",
          "topic": "shader",
          "title": "Drive diffuse color from a primvar reader",
          "read": [
            "preview",
            "shading",
            "primvars"
          ],
          "task": "On a two-face mesh, author an unindexed uniform tint primvar with red and blue color values. Set a UsdPrimvarReader_float3 shader’s varname to tint and connect its result to the bound UsdPreviewSurface diffuseColor.",
          "success": "The two faces render different colors using one material. Swap the two primvar values and the colors trade faces while the binding and shader connections stay the same.",
          "page": 11
        },
        {
          "objective": "review-visualization",
          "topic": null,
          "title": "Trace a color from the report to the rendered plate",
          "read": [
            "shading",
            "preview",
            "bindingAPI"
          ],
          "task": "On the original cell, query the inspection finish, mesh displayColor and resolved material for ArmA. In a working copy, connect a UsdPrimvarReader_float3 for displayColor to the bound preview shader’s diffuseColor. Compare before and after under fixed lighting in a compatible renderer.",
          "success": "The inspection token stays blue and the binding remains /Cell/ArmA/Looks/Coating. Before the edit the preview shader’s diffuse input is (0.5,0.5,0.5). Afterward it reads (0.2,0.6,0.2) from the mesh, giving a greener plate. Verify the connection and the primvar independently of the image.",
          "page": 11,
          "retry": [
            "8.1",
            "8.3",
            "8.4"
          ],
          "sample": {
            "label": "Try guide questions 9–10",
            "page": 15,
            "answers": 20
          },
          "kit": true
        }
      ],
      "exchange": [
        {
          "objective": "4.1",
          "topic": "roundtrip",
          "title": "Convert a USD part to glTF",
          "read": [
            "geometryLab",
            "exchange",
            "proGltf",
            "units",
            "normalTransform"
          ],
          "task": "Convert a red Y-up block with a 200-unit edge and metersPerUnit of 0.01 to glTF. Repeat with a Z-up mesh, nonuniform scale and a UV seam. Inspect both in a second viewer.",
          "success": "The first edge measures 2 m within 1 mm. Check the material, up direction, normal perpendicularity and vertex count at the seam. Record converter settings and material approximations.",
          "page": 7
        },
        {
          "objective": "4.2",
          "topic": "mapping",
          "title": "Write a field-by-field exchange map",
          "read": [
            "geometryLab",
            "exchange",
            "materials",
            "proGltf"
          ],
          "task": "Map a glTF material with a base color, metallic factor, and roughness factor to a USD Preview Surface network. Add a row for a source extension your importer does not support.",
          "success": "The table names the source field, destination shader input, value type, color-space assumptions, and loss policy. A trial material with metallic 0.2 and roughness 0.8 yields those two values in USD.",
          "page": 7
        },
        {
          "objective": "4.3",
          "topic": "mapping",
          "title": "Measure text and binary encodings",
          "read": [
            "formats",
            "proLayerConvert",
            "perf"
          ],
          "task": "Encode one geometry-heavy layer as USDA and USDC. Record each size and the median of five open times using the same machine and loading conditions. Edit one property in the text representation.",
          "success": "Both original encodings reopen with matching geometry and property values. The measurements and text diff support separate recommendations for review, repeated loading, and long-term retention.",
          "page": 7
        },
        {
          "objective": "4.4",
          "topic": "roundtrip",
          "title": "Run a DCC–USD–DCC geometry test",
          "read": [
            "populationLab",
            "exchange",
            "validationLab",
            "proMayaImport",
            "stageAPI"
          ],
          "task": "Build a parent and child mesh in a digital content creation tool. Translate the parent by one meter and assign a material. Script an export, start an empty scene, run the importer, and compare results.",
          "success": "Report the number of meshes, child world position in meters, and bound material before and after. Both positions agree within 1 mm. Identify the first boundary responsible for any mismatch.",
          "page": 7
        },
        {
          "objective": "4.5",
          "topic": "mapping",
          "title": "Preserve a domain-specific field",
          "read": [
            "roundTripFields",
            "schema",
            "genSchema"
          ],
          "task": "A source part has serial ID A17 and rated load 250 N. Define an applied API schema for those fields, map the exporter and importer to it, and pass the part through both.",
          "success": "The exported prim retains its geometry type, advertises the applied API, and exposes a string ID and numeric load with documented units. Reimport recovers both values.",
          "page": 7
        },
        {
          "objective": "4.6",
          "topic": "roundtrip",
          "title": "Make a validator fail on a bad face",
          "read": [
            "geometryLab",
            "validationLab",
            "proMeshApi"
          ],
          "task": "Write a mesh-integrity check for DCC exports. Run it on a valid triangle with point indices [0,1,2], then on a copy with index 3 and only three points.",
          "success": "The valid file passes. The faulty file fails with the mesh path and an out-of-range index diagnostic. The same check also detects a mismatch between face counts and the length of the index array.",
          "page": 7
        },
        {
          "objective": "4.7",
          "topic": "mapping",
          "title": "Write a small points exporter",
          "read": [
            "converter",
            "exportLab"
          ],
          "task": "Write a converter for three CSV rows containing a sensor ID and xyz coordinates in millimeters. Export a UsdGeomPoints prim in a meter stage and preserve IDs as a per-point integer primvar.",
          "success": "Reopening the USD yields three points and three IDs in matching order. A source x value of 250 becomes 0.25 and metersPerUnit is explicitly set to 1.",
          "page": 7
        },
        {
          "objective": "4.8",
          "topic": "roundtrip",
          "title": "Extend an importer to recover attributes",
          "read": [
            "roundTripFields",
            "proMayaImport",
            "custom"
          ],
          "task": "In a DCC with an import extension API, add a hook that copies the USD attribute inspection:status from each imported part to a native string field. Import two parts with different status values. Keep an unsupported property authored inside a source variant.",
          "success": "A fresh import maps both values to the correct native objects, including after a placement is renamed. Use the importer’s prim-to-object map so the match survives name changes. Switch variants and verify the original property spec still has its layer and variant context.",
          "page": 7
        },
        {
          "objective": "review-exchange",
          "topic": null,
          "title": "Round-trip a plate with a unit contract",
          "read": [
            "exchange",
            "units",
            "validationLab"
          ],
          "task": "Export the ArmA plate at time 0 to a target tool whose working unit is millimeters. Preserve its outline and material assignment, then return it to a meter-based USD stage. Record source, intermediate and returned measurements. Explicitly document any shader approximation.",
          "success": "The four-point plate spans 1000 by 500 mm in the receiving tool and 1 by 0.5 m in the returned scene, within a stated tolerance. Compare the bound material and diffuse color under the same conditions. Trace any scale or appearance error to the first boundary where it appears.",
          "page": 7,
          "retry": [
            "4.1",
            "4.2",
            "4.6"
          ],
          "sample": {
            "label": "Try guide question 12",
            "page": 16,
            "answers": 20
          },
          "kit": true
        }
      ],
      "modeling": [
        {
          "objective": "5.1",
          "topic": "mesh",
          "title": "Author one primvar value per face",
          "read": [
            "geometryLab",
            "primvars",
            "proPrimvarApi"
          ],
          "task": "On a two-face mesh, create a float primvar named wear with uniform interpolation and values 0.1 and 0.9. Save, reopen, and inspect its type, interpolation, and values.",
          "success": "The reopened property is primvars:wear with type float[], uniform interpolation, and two values. Face zero reads approximately 0.1 and face one approximately 0.9.",
          "page": 8
        },
        {
          "objective": "5.2",
          "topic": "types",
          "title": "Choose and verify semantic value types",
          "read": [
            "retimingLab",
            "sdf",
            "properties",
            "scaleOffsets"
          ],
          "task": "Model a texture filename, a finite operating mode, and an RGB tint on a prim. Author each value, reopen the layer, and print each attribute’s type name alongside its value.",
          "success": "Use asset for the texture path, token for the mode, and color3f for the tint. Explain how these types let downstream readers distinguish asset resolution, identifiers, and color handling.",
          "page": 8
        },
        {
          "objective": "5.3",
          "topic": "types",
          "title": "Store nested custom metadata",
          "read": [
            "retimingLab",
            "metadata",
            "proObjectData"
          ],
          "task": "Attach a calibration revision and an instrument ID to a sensor prim under customData. Update only the revision in a stronger layer, then inspect the composed dictionary.",
          "success": "The composed dictionary reports revision 2 and the original instrument ID. The weak layer retains revision 1. Both values are retrievable as metadata without adding a scene attribute.",
          "page": 8
        },
        {
          "objective": "5.4",
          "topic": "types",
          "title": "Inventory authored and schema properties",
          "read": [
            "properties",
            "rel",
            "primEdit"
          ],
          "task": "Define a Cube and author only its size plus a custom relationship to /Rig. Print its complete property names, its authored property names, and the relationship targets.",
          "success": "The authored list contains size and the custom relationship. The complete list includes additional built-in properties. Inspecting the relationship yields /Rig and inspecting size yields a numeric value.",
          "page": 8
        },
        {
          "objective": "5.5",
          "topic": "mesh",
          "title": "Diagnose a primvar interpolation defect",
          "read": [
            "geometryLab",
            "primvars",
            "proPrimvarApi"
          ],
          "task": "On an indexed quad, give an unindexed displayColor primvar four different colors but declare constant interpolation. Compare the value count with each interpolation mode, then repair it.",
          "success": "Constant needs one value. Vertex matches the four points. Explain why the face vertex indices are separate from the primvar values and verify the gradient in a renderer that reads displayColor.",
          "page": 8
        },
        {
          "objective": "5.6",
          "topic": "mesh",
          "title": "Recompute time-sampled local bounds",
          "read": [
            "retimingLab",
            "bounds",
            "time"
          ],
          "task": "Create a mesh with points sampled at times 1 and 2 and an authored extent at each time. At time 2, move the maximum-x vertex from x=1 to x=3 and update the corresponding extent.",
          "success": "At time 2 the local extent maximum x is 3 and encloses every point. Time 1 retains its original extent. Verify the stored values after reopening the file.",
          "page": 8
        },
        {
          "objective": "review-modeling",
          "topic": null,
          "title": "Repair an animated plate’s extent",
          "read": [
            "bounds",
            "primvars",
            "proMeshApi"
          ],
          "task": "On a copy of the plate, author points at time 0 and 24. At time 24, double the x coordinates and keep y and z fixed. Store a matching extent at each time. Add a uniform wear primvar with one value per face and verify the saved file after reopening.",
          "success": "Time 0 has maximum local x=1 and time 24 has x=2. Both minima are (0,0,0) and both maximum y values are 0.5. Each authored bound encloses all four points at that time. The plate still has one face, so the unindexed uniform primvar contains one element.",
          "page": 8,
          "retry": [
            "5.1",
            "5.5",
            "5.6"
          ],
          "sample": {
            "label": "Try guide questions 3–4",
            "page": 13,
            "answers": 20
          },
          "kit": true
        }
      ],
      "debugging": [
        {
          "objective": "6.1",
          "topic": "profile",
          "title": "Measure batched Sdf changes",
          "read": [
            "changes",
            "perf"
          ],
          "task": "Open a stage, listen for ObjectsChanged notices, and edit 100 existing attribute specs through Sdf. Repeat from an identical baseline inside a single Sdf.ChangeBlock. Count notices and compare final values after the block closes.",
          "success": "Both runs leave the same 100 values. Report the notice counts and elapsed times. The grouped run coalesces downstream change processing. Keep all Usd reads and dependent operations outside the block.",
          "page": 9
        },
        {
          "objective": "6.2",
          "topic": "introspect",
          "title": "Trace a masked time sample",
          "read": [
            "populationLab",
            "stack",
            "value",
            "muting",
            "compositionQuery",
            "introducingLayer"
          ],
          "task": "A weak layer animates a float from 2 at time 1 to 8 at time 9. A stronger sublayer supplies only a default of 5. Predict the value at time 9, inspect the property stack, then mute the stronger sublayer.",
          "success": "The composed value changes from 5 to 8. Record the two contributing spec paths, strength order, and whether each authored a default or samples. Unmuting restores 5.",
          "page": 9
        },
        {
          "objective": "6.3",
          "topic": "introspect",
          "title": "Repair a broken relative dependency",
          "read": [
            "resolutionLab",
            "resolver",
            "tools",
            "arResolver",
            "assetAnchor"
          ],
          "task": "A working assembly references ./assets/bracket.usda. Move the assembly layer into a scenes subdirectory while leaving assets in place. Capture the unresolved-reference diagnostic and correct the path relative to the moved layer. Compare an anchored texture path and a bare search path with a fallback library.",
          "success": "The failing reference identifies its owning layer. After repathing to ../assets/bracket.usda, reopening the stage in a fresh process restores the bracket even when launched from a different working directory. Record which identifier resolves and which file supplies the bytes.",
          "page": 9
        },
        {
          "objective": "6.4",
          "topic": "introspect",
          "title": "Locate the ancestor hiding geometry",
          "read": [
            "proImageable",
            "tracing"
          ],
          "task": "A mesh has inherited visibility, a valid material, and valid geometry. Author invisible on a parent and inspect the mesh in usdview. Walk up from the mesh and find the first effective hide.",
          "success": "Compare the mesh’s local visibility value with its computed visibility. Identify the parent property path, remove or correct the parent opinion, and show the mesh becomes visible with the same material.",
          "page": 9
        },
        {
          "objective": "6.5",
          "topic": "profile",
          "title": "Collect a diagnostic and a timing trace",
          "read": [
            "proTrace",
            "proDiagnostic",
            "proTfDebug"
          ],
          "task": "Instrument stage opening and traversal as separate Trace scopes. Run once on a working assembly and once with a missing reference. Capture diagnostics using a delegate and save the trace report for both runs.",
          "success": "The trace names both scopes and their durations. The diagnostics identify the missing resource on the failing run. Explain when a TfDebug symbol or memory-allocation tags would provide different evidence.",
          "page": 9
        },
        {
          "objective": "review-debugging",
          "topic": null,
          "title": "Distinguish an unloaded mesh from a hidden one",
          "read": [
            "populationLab",
            "tools",
            "refpay",
            "proImageable",
            "stageAPI"
          ],
          "task": "Reproduce two reports of a missing ArmA plate. First open the unedited cell without loading payloads. Then fully load a fresh copy and author invisible on ArmA. Record prim existence, load state and effective visibility for each run. Propose the smallest repair and retest.",
          "success": "In the first run the plate prim is absent until the arm payload loads. In the second the prim exists and inherits invisibility from ArmA. Restoring the ancestor to inherited reveals it. The geometry file and material binding can stay the same in both repairs.",
          "page": 9,
          "retry": [
            "6.2",
            "6.3",
            "6.4"
          ],
          "sample": {
            "label": "Try guide question 13",
            "page": 17,
            "answers": 20
          },
          "kit": true
        }
      ],
      "pipeline": [
        {
          "objective": "7.1",
          "topic": "delivery",
          "title": "Build a repeatable separation-of-formats test",
          "read": [
            "exchange",
            "proGltf",
            "validationLab"
          ],
          "task": "Set up a delivery job that converts a versioned USD part to glTF. Record its source revision, converter version, conversion options, and world bounds in meters. Rebuild into an empty output directory.",
          "success": "Both deliveries pass the same geometry and material checks in the receiving tool. Add a deliberate scale error and show the delivery fails the bound tolerance before publication.",
          "page": 10
        },
        {
          "objective": "7.2",
          "topic": "publish",
          "title": "Write an asset structure contract",
          "read": [
            "asset",
            "defaultPrim",
            "workstreams"
          ],
          "task": "Give a second team a one-page publish contract for a referenced fixture. Specify the root and defaultPrim, public child paths, units, dependency policy, and which team owns each layer. Test it using a tiny consuming stage.",
          "success": "A colleague can reference the published file without providing a target prim, identify the agreed attachment path, and reopen its dependencies. Record how one deliberately renamed public path fails the contract.",
          "page": 10
        },
        {
          "objective": "7.3",
          "topic": "publish",
          "title": "Separate authoring and delivery encodings",
          "read": [
            "formats",
            "proLayerConvert"
          ],
          "task": "Choose encoding policies for a small hand-reviewed assembly and a heavy points cache. Build both candidates, inspect the review diff and sizes, and reopen the archived publish on a clean machine.",
          "success": "The policy cites a measured size or timing and an observed diff for each use case. The archive includes dependency and version information, and its restored stage reproduces the recorded prims and values.",
          "page": 10
        },
        {
          "objective": "7.4",
          "topic": "delivery",
          "title": "Add a round-trip regression to publishing",
          "read": [
            "validationLab",
            "exportLab",
            "proMayaImport"
          ],
          "task": "Automate a DCC export and reimport for two publish revisions of the same part. Revision B adds one child. Capture a path-and-property manifest from each fresh reimport and compare against its expected revision.",
          "success": "Revision A and B each pass their own manifest. Running revision B against the A manifest reports the extra child by path. Repeating either job from clean input gives the same semantic result.",
          "page": 10
        },
        {
          "objective": "7.5",
          "topic": "publish",
          "title": "Pin an asset revision with a resolver context",
          "read": [
            "resolutionLab",
            "resolver",
            "asset",
            "arResolver"
          ],
          "task": "Configure a custom resolver that maps one logical bracket identifier to v1 in a review context and v2 in a release context. Open the identical assembly separately under both contexts and record the resolved layer paths.",
          "success": "The USDA assembly text stays identical. The review stage exposes the v1 marker and the release stage exposes v2. Reopening with the recorded contexts reproduces both results.",
          "page": 10
        },
        {
          "objective": "7.6",
          "topic": "publish",
          "title": "Capture provenance on each published root",
          "read": [
            "metadata",
            "proObjectData"
          ],
          "task": "Add an exporter hook that writes the part’s source revision and exporter version into namespaced customData on the published root. Publish two revisions and inspect each after reloading.",
          "success": "The two roots show their respective source revisions and exporter version. A reader can retrieve the same keys through the Usd metadata API and identify a publish whose revision value is missing.",
          "page": 10
        },
        {
          "objective": "7.7",
          "topic": "delivery",
          "title": "Validate portable authored asset paths",
          "read": [
            "deliveryLab",
            "proSdfAsset",
            "resolver",
            "modifyPaths"
          ],
          "task": "Check ./maps/base.png, an absolute path and ../outside.png against a package boundary from the owning layer. On a copy, use one callback to rewrite a reference and a texture, keep a third path and reopen in a new directory.",
          "success": "Accept the packaged texture. Report absolute and escaping paths with the layer and identifier. Distinguish a missing file from a policy failure. Verify both moved assets, the untouched third path and the original layer.",
          "page": 10
        },
        {
          "objective": "7.8",
          "topic": "publish",
          "title": "Run an importer extension as a pipeline step",
          "read": [
            "proMayaImport",
            "validationLab"
          ],
          "task": "Extend the DCC import hook to attach a source prim path and revision to each imported part. Run it on two separate sources whose part names coincide, then repeat in a new empty scene.",
          "success": "Both objects retain the correct source path and revision in each run. Your automated check reports any missing or ambiguous provenance, detects a deliberately absent revision, and records the importer version.",
          "page": 10
        },
        {
          "objective": "review-pipeline",
          "topic": null,
          "title": "Verify a portable publish in a clean location",
          "read": [
            "deliveryLab",
            "asset",
            "resolver",
            "validationLab"
          ],
          "task": "Publish a copy of the cell and record every contributing layer, its revision or digest, and the authored relative path that leads to it. Move the complete publish to a new directory. Open it in a fresh process with the source tree unavailable. Repeat with geometry.usda omitted.",
          "success": "The intact publish lists four USD layers. With payloads loaded, ArmA’s plate and its bound Coating resolve from the delivered files. The intentionally incomplete delivery fails the dependency check and reports the missing geometry layer and its owner, arm.usda. Restoring the file returns the publish to a passing state.",
          "page": 10,
          "retry": [
            "7.2",
            "7.6",
            "7.7"
          ],
          "sample": {
            "label": "Try guide questions 5, 7 and 8",
            "page": 13,
            "answers": 20
          },
          "kit": true
        }
      ]
    }
  };
  for (const [track, exam] of Object.entries(tracks)) {
    for (const domain of exam.domains) {
      domain.steps = checkpoints[track][domain.id];
    }
  }
})();
