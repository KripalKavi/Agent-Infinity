# Proposed visual direction

The original style brief for Moonstone Mysteries. The playable game uses illustrations built from vector paths, gradients and seeded texture, with animated wings layered over the scenes.

## A luminous, hand-painted storybook world

Build richly painted places with layered depth, soft magical light, warm characters, and clearly readable clues. Use Ori's environmental atmosphere as the main reference for a picture-and-choice detective adventure.

## Reference and rationale

- [Ori's official media gallery](https://www.orithegame.com/media/) supplies the game's reference collection.
- [Interview with Ori artists Jeremy Gritton and Daniel van Leeuwen](https://www.cgmagonline.com/interviews/blending-art-and-music-with-ori-and-the-will-of-the-wisps/) discusses palette, shape language, environmental storytelling, composition, gameplay readability, and the contrast between large landscapes and small details from nature.
- [Ori reference screenshot published with that interview](https://www.cgmagonline.com/wp-content/uploads/2021/02/blending-art-and-music-with-ori-and-the-will-of-the-wisps-2-1280x720.jpg) is third-party reference art, not an asset for the detective game.

The decisions below are our proposed adaptation, not claims about Ori's exact production specifications.

## Visual pillars

1. **Painted depth.** Soft brush textures, organic shapes, foreground foliage, clear scene objects, and distant scenery that fades into colored haze. The scene should feel like an illustration one could step into.
2. **Light with a purpose.** Soft teal and violet atmosphere balanced by honey-gold sunlight or lantern light. Reserve the strongest local contrast for the current subject of investigation. Keep enough midtone detail to inspect objects comfortably.
3. **Warm character acting.** Give Tia expressive eyes, eyebrows, ears, and posture. Frame her large enough to see her reactions.
4. **Beautiful, fair clues.** Give evidence a distinct shape and clear surroundings. Keep butterfly movement, reflection geometry, jewelry patterns, and other puzzle facts consistent between images. Decorative glows must not obscure or falsely identify clues.
5. **A calm reading area.** Pair each scene with a warm ivory story panel, dark ink text, and three equally prominent action buttons. Use a readable rounded humanist typeface for story text; save decorative lettering for occasional titles. No answer is visually highlighted before selection.

## Proposed palette

These are starting colors, not sampled Ori colors or locked production tokens.

| Color | Starting value | Role |
| --- | --- | --- |
| Deep teal | #214B55 | Framing foliage and environmental depth |
| Soft turquoise | #7BCBC5 | Atmospheric distance and gentle magical light |
| Periwinkle | #A6A1DE | Butterflies, soft shadow, and selected magical accents |
| Moonstone ivory | #F7F0DF | Stone highlights and the story panel |
| Honey gold | #E7B86A | Sunlight, lanterns, and celebratory warmth |
| Dark ink | #263746 | Readable story and action text |

The palette should shift with location while preserving the same painting technique and readability. Everyday stories can be sunny and grounded; magical stories can emphasize luminous accents.

## Butterfly Gate environment study

Use the gate encounter before the reflection test as the first concept image. A wide, three-quarter view from a child's eye level shows a stone crescent arch framed by moss and gently curving trees. A dense curtain of blue butterflies hides the doorway, while both real stone posts remain visible. A small brass lantern sits near one post. Warm sunlight crosses the path and balances the cool butterfly light. Background trees soften into turquoise haze.

Keep the path and inspection area open. The arch is a clear focal point, large enough to inspect. This particular scene does not contain the reflection tray yet.

This is a scene composition for a mystery illustration. The user explores through choices beneath the image, so the frame should prioritize faces, objects, and relationships that can be inspected.

## Applying the same style to the selected collection

| Story | Scene treatment |
| --- | --- |
| Butterfly Gate | Teal woodland depth, luminous blue wings, warm light on stone |
| Bicycle Parade | Sunny neighborhood paths, leafy shadows, tactile painted signs and flowerpots |
| Gymnastics Star | Bright interior, warm wooden details, clear fabric and fastening textures |
| Princess in Three Places | Airy garden palace, soft jewel colors, mirrors with consistent geometry |
| Royal Teacake | Warm cream, rose and honey colors, readable icing and glass surfaces |
| Rainbow in the Locked Tower | Quiet stone interior, one strong sunbeam, clearly composed crystal and rainbow |
| Treasure Worth More Than Diamonds | Familiar locations brought together with warm celebratory light |

## Generation brief

The original environment brief is preserved in [butterfly-gate-concept-prompt.txt](butterfly-gate-concept-prompt.txt). The [illustration source](../sites/butterfly-gate/artwork/illustrations.mjs) implements the scene in code.
