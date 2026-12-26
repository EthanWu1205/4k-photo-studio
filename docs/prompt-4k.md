# 4K / Minecraft / Portrait prompts

## 17. Photo effects: 4K / Minecraft / Professional Portrait (the user screenshots, 2026-12-23)

Source: three screenshots the user sent 2026-12-23 17:53 PT, numbered
1. 4K Effect, 4. Minecraft Effect, 5. Professional Portrait in the
original set (2 and 3 not sent). Observed: before/after pairs plus the
full prompt text under each. Test run same day: cropped the Before
halves, ran each prompt verbatim (plus remove Before label), samples in
workspace/imagine_media/ (4K 1600x1600, Minecraft 1248x1712, Portrait
1376x1808), crops in workspace/image-effects-test/. the user verdict:
4K approved 2026-12-23 after all three ran on his campus photo
("very useful tool and you did a very well"); 4K Photo Studio side
chat + space 4k-photo-studio
created that day, standing rule there is original 4K prompt verbatim
on every upload. Minecraft/Portrait unjudged. Self-check flaws: 4K tie read navy vs dark in
source; Minecraft greens/water more saturated than reference after;
Portrait kept the smile instead of reference neutral expression.
Acceptance for future runs: same identity/pose/framing, no text, no
plastic skin, judge side by side with reference after (§8/§14).

### 1. 4K Effect (verbatim prompt)
Ultra-high-resolution 4K enhancement based strictly on the provided
reference image. Absolute fidelity to original facial anatomy,
proportions, and identity. Preserve expression, gaze, pose, camera
angle, framing, and perspective with zero deviation. Clothing, hair,
skin, and background elements must remain unchanged in structure,
placement, and design. Recover fine-grain detail with natural realism.
Enhance pores, fine lines, hair strands, eyelashes, fabric weave,
seams, and material edges without introducing stylization. Maintain
original color science, white balance, and tonal relationships exactly
as captured. Lighting direction, intensity, contrast, and shadow
behavior must match the source image precisely, with only improved
clarity and expanded dynamic range. No relighting, no reshaping.
Remove any grain, apply controlled sharpening with high-frequency
detail reconstruction. Remove compression artifacts and noise while
retaining authentic texture. No smoothing, no plastic skin, no
artificial gloss. Facial features must remain consistent across the
entire image with coherent anatomy and clean, stable edges. Negative
constraints: no warping, no facial drift, no added or missing anatomy,
no altered hands, no distortions, no perspective shift, no text or
graphics, no hallucinated detail, no stylized rendering. Output must
read as a true-to-life, photorealistic upscale that matches the
reference exactly, only clearer, sharper, and higher resolution.

### 4. Minecraft Effect (verbatim prompt)
Keep the human subject 100 percent photorealistic and untouched. No
pixel filter, no stylization, no lighting remap on skin. Preserve
exact facial detail, pores, fabric weave, hair strands, natural
shadows. Expression and posture remain identical. Rebuild the
background as a structurally accurate Minecraft voxel replica of the
original location. Do not reinterpret. Match the exact layout,
spacing, depth, and geometry from the reference image. If there is a
path, replicate its exact curve and width using gravel or dirt blocks.
If there are trees, match trunk positions, height ratios, canopy
spread using appropriate log and leaf blocks. If there are buildings,
recreate their silhouette, window placement, roof angle using
Minecraft block geometry. If there are rocks, benches, fences, signs,
convert them into block equivalents but maintain their exact position
and proportion relative to the subject. Perspective must match the
original photo perfectly. Horizon line, camera height, focal distance,
framing, subject scale all identical. Any object physically touching
the subject must convert into Minecraft logic.

### 5. Professional Portrait (verbatim prompt)
Image edit directive, convert the subject from the input photo into a
clean professional studio headshot while preserving the exact clothing,
hairstyle, and accessories from the original image. Studio portrait
look. Tight head and shoulders framing, centered composition, neutral
confident expression, eyes directly toward camera. Professional talent
headshot aesthetic used by casting agencies and magazine profiles.
Background minimal seamless light gray studio backdrop with soft
falloff. No visible texture or environment. Lighting setup high-end
three-point lighting with key light slightly above eye level, bounced
fill, and rim light behind subject. Subtle rim light to separate
subject from background. Even illumination across face with gentle
shadow under jawline. Catchlights visible in both eyes. Camera
perspective eye level. Shot on common 85mm portrait lens. Crisp focus
on eyes, shallow depth of field so ears and shoulders fall slightly
softer. Skin rendering realistic and professional. Natural pores
visible, subtle skin texture, no plastic smoothing. Balanced color
grading, neutral skin tones, clean contrast. Hair carefully groomed
but natural. Individual strands visible. Clothing preserved exactly as
in the source image with accurate fabric texture, folds, and color.
Retouch level magazine professional but realistic. Remove temporary
blemishes only. Keep natural facial structure, freckles, pores, and
fine lines. Final look polished agency headshot.

Use rule: when the user uploads a photo and names one of these, run that
prompt verbatim on his photo, same aspect/framing, no added text.
Routing (the user, 2026-12-23): 4K lives in 4K Photo Studio chat/space,
every upload there gets it. Minecraft lives in Poster Studio
(chat + space poster-studio) as
another style option, "Minecraft Background": subject stays 100%
photorealistic/untouched, background rebuilt as structurally accurate
Minecraft voxel replica of the same location, same perspective/framing.
Include it in Poster Studio all-styles batches as a fun option unless
the user says poster-only, and run it alone whenever he uploads a photo
and asks for a fun/Minecraft background. Adapt block choices to the
actual scene (brick path -> brick blocks, bare winter tree -> dark log
blocks with moss leaf blocks, building silhouette/windows/roof in
block geometry) while keeping the prompt's constraints verbatim.
Known flaws to check: invented building features (spire appeared
2026-12-23), thin twigs staying real instead of voxel, oversaturated
greens. Professional Portrait has no home chat yet; run on request.


## Dehaze
Black fill Soft Light 25–45% full frame; white circle masked to background (invert subject mask, feather 20–60px) Soft Light/Screen 10–25%. Protect skin highlights, check hair halo. Pair with 4K prompt for true detail.
