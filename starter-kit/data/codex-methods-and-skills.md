# Codex Website Methods: Summary, Skills & Prompts

> Source Google Doc ID: `1WPcsE5ZdXGWC1fz7zlC4cQCIC2216pJdH6NV7ll5mDw`

Codex Website Methods: Summary, Skills & Prompts
Source: 3 Insane Ways To Actually Build Beautiful Websites Using Codex by AI LABS (@AILABS-393) | Notion Prompt Sheet
1. Summary of the 3 Methods & Codex Sites Deployment
Method 1: Motion Graphics Video Turned Into a Landing Page (00:24)
* Core Idea: Instead of prompting a static site in one shot, generate a motion design launch video entirely in code first, then have Codex convert that video into a continuous, scroll-driven React landing page.
* How It Works:
   1. Step 1 (Make the Video): Use a code-based video skill (such as Take One) inside Codex, specifying what the launch video is for, its duration, and that it must be built using code only.
   2. Step 2 (Convert to Landing Page): Drop the generated video into Codex. The agent uses ffmpeg to extract contact sheets (1 fps for overview, 4 fps for detail) so it can "watch" the video and track changes over time.
   3. Key Design Concepts:
      * Carrying Idea: One consistent visual device or element from the video that moves across the page as the user scrolls (in the demo, scale expanding outward from a pebble for a construction company).
      * Two Surfaces: Splits the page into a marketing surface (the video's motion, responsible for design) and an information surface (headings and 2–3 specific facts integrated directly into the motion for clarity rather than sitting in separate cards).
      * Landings: Exact scroll positions where the motion pauses and settles cleanly—even after a half scroll—so information is never left half-shown, ending on the conversion step (e.g., a quote request form).
Method 2: Real 3D Landing Pages with Three.js (06:00)
* Core Idea: Build real, interactive 3D objects and scenes (not a 3D video faking it) using GPT-6 models and Three.js, visually verify every angle, and then animate them on scroll in a Next.js landing page.
* How It Works:
   1. Step 1 (Build & Review 3D Scene): Install Three.js skills. Provide your site idea and optional reference images (demo: a glass carafe pouring coffee into a mug for Highpour). When a scene has multiple objects, Codex spins up independent sub-agents to build each object separately, assembles them, and renders them on the machine's real GPU via headless Chrome (--use-angle=metal) from front, back, left, right, top, and best angles. It enforces HDRI lighting, soft shadows, Neutral tone mapping, and physical constraints (e.g., liquid level and continuous flow), then outputs review.html with an interactive orbit view for approval.
   2. Step 2 (Scroll-Controlled Landing Page): Once approved, Codex converts the scene into a full Next.js landing page. It treats the 3D objects like footage in a video edit (scroll moves the objects while the camera stays still), writes a 3–5 beat storyboard (each beat a full-screen art-directed composition with oversized type and a hard pause for copy), and records the scroll at 20 fps via headless Chrome to catch and fix brief glitches before transitioning to normal scrolling after the hero section.
Method 3: Recreating Animations from a Reference Website (10:08)
* Core Idea: Screenshots and design tokens only capture a site's static look, not its motion. This method records a video of a reference site, extracts and rebuilds its animations frame by frame using Reanimate, and applies those motion mechanics to a completely different brand and visual style.
* How It Works:
   1. Record & Analyze: Codex installs the Reanimate skill, uses a Playwright script in Chromium (1440x900) to record scrolling and mouse interactions on the reference site (demo: polpharmabiologics.com with clean Liquid Glass-style animations), converts the recording to .mp4 with ffmpeg, and inspects it frame by frame with Reanimate's filmstrip tool to document every animation's driver and role in motion.md.
   2. Plan & Rebuild: Codex maps each numbered animation into plan.md for your own site concept (demo: Ember Roasters coffee shop), swaps in native objects generated via Codex's image generation tool (or user-provided images) in a consistent style, rebuilds each animation with Reanimate on a single pinned full-screen stage, and verifies screenshots at 1440px and 390px wide against the recording. Minor bugs can be fixed by asking Codex to edit them manually.
Deploying with Codex Sites Plugin (13:02)
* The Sites plugin launches automatically when building a new site in Codex.
* Ask Codex to deploy the site to receive a live link.
* Open the Sites menu to add a custom domain and adjust visibility settings (every new site starts private by default).
2. Exact GitHub Repo Links & Setup Instructions
Method 1 Skills
* Take One (Primary Motion Video Skill): https://github.com/talsiach/take-one
* Other Motion Video Skills:
   * https://github.com/charlie947/motion-graphics-skills
   * https://github.com/Barty-Bart/motion-graphics
* Setup Instructions:
   1. Use a code-based video skill (e.g., take-one) inside Codex to generate a motion design launch video in code only, specifying the purpose and duration.
   2. Ensure ffmpeg is available so Codex can tile the video into contact sheets (1 fps overview, 4 fps detail).
   3. Drop the generated video into Codex and run the Method 1 Step 2 prompt, updating the conversion goal in the first line.
Method 2 Skills
* Three.js Skills: https://github.com/CloudAI-X/threejs-skills
* Setup Instructions:
   1. Instruct Codex inside Prompt 1 to install the Three.js skills directly from github.com/CloudAI-X/threejs-skills.
   2. Replace everything under MY IDEA with your site concept and desired 3D scene (plus optional reference images).
   3. Review review.html in the browser, request any fixes until satisfied, and then send Prompt 2 in the same chat to build the Next.js landing page.
Method 3 Skills
* Reanimate: https://github.com/NiazMorshed2007/reanimate
* Setup Instructions:
   1. Install the Reanimate skill into your project and run its setup script via Codex:
npx skills add NiazMorshed2007/reanimate -a codex -y
   2. Replace Reference site with the URL of the site whose animations you want to study, and replace My site with your own brand/idea.
   3. Codex will handle Playwright recording, ffmpeg conversion, Reanimate filmstrip analysis (motion.md), section planning (plan.md), asset generation, and 1440px/390px visual verification.
3. Exact Prompts & Templates
Method 1 — Step 1: Make the Video
(Instructional template from the video/Notion page)


Use any code-based motion video skill (e.g., Take One) inside Codex. Tell it:


   * What the launch video is for
   * How long it should be
   * To make the video using code only
Method 1 — Step 2: Turn the Video into a Landing Page
(Exact prompt)


Turn this video into a landing page, built as a React app, whose one job is getting visitors to request a quote from Apex Construction.


Watch the video with ffmpeg: tile it into contact sheets at 1 frame per second for the overview and 4 frames per second for the detail, then view every sheet. Name its carrying idea: the one device that makes the whole film feel connected. List its elements: every object, word, texture, color and typeface worth building.


Make new motion graphics from those elements, drawn in code. The film supplies the story and the parts, and the page is a new piece made from them.


Make the carrying idea the structure of the page: one continuous piece of motion played by the scroll, where every part grows out of the last and scrolling back plays it in reverse. Layer every frame, match the film's richness, pace it slowly, and give the climax the most scroll.


Give the page two surfaces. The marketing surface is the film's motion, and its job is design. The information surface is what the visitor needs in order to act, and its job is clarity. Integrate the information into the motion, set on things the film already shows, so the flow carries straight through it. Each stop answers the visitor's question at that moment with a heading and two or three specific facts.


Each stop is a landing: one exact scroll position the page settles on, even from a half scroll, with its information whole.


End the page on the quote form.
Method 2 — Prompt 1: Build and Review the 3D Scene
(Exact prompt)


Install the Three.js skills from github.com/CloudAI-X/threejs-skills and use them to write the geometry and materials.


Using MY IDEA below, design and build one striking photoreal 3D scene with Three.js for the hero of the website. Decide the objects, what they do, and the world they live in.


Follow these rules the whole way through:


- Build each object separately, each with its own sub-agent, then import them all into one scene without changing their shapes.
- Check everything visually, on the machine's real GPU, by launching headless Chrome with --use-angle=metal. Look at each object from the front, back, left, right, top and its best angle, and fix anything broken, floating or out of proportion.
- It has to look like a photograph, not a 3D render. Light it with a real HDRI of the world it lives in, and put the main light exactly where the brightest source is in that HDRI, coming from the side and slightly behind. Use soft shadows and Neutral tone mapping. Compare it to any reference images, name whatever gives away that it's computer-made, and fix that.
- Anything connected or flowing stays one continuous thing, and the setup has to be physically possible. A liquid inside a container is made from the container's own inner surface and stays level as the container moves.
- Light see-through materials inside the final scene, against what they actually refract, and give them a soft dark edge so they stand out from the background.


When it's ready, build review.html and open it in the browser. Show any reference images first, then the best angle large, then front, back, left, right and top, plus a live view I can drag to orbit around the scene. Then wait for me. I'll tell you what's wrong, you fix exactly that and open it again, and we repeat until I approve it.


MY IDEA


A landing page for Highpour, a small-batch coffee subscription. The 3D is a glass carafe pouring coffee into a mug, floating in the sky.
Method 2 — Prompt 2: Turn the Scene into the Landing Page
(Exact prompt — send in the same chat after approving review.html)t
Turn the approved 3D scene into a full Next.js landing page for this idea. Keep the objects, materials and light exactly as I approved them.


Treat the 3D like footage in a video edit. The visitor's scroll is the playhead, and it moves the objects. The camera holds still and the objects stay whole.


Write the storyboard yourself: 3 to 5 beats, each one a designed full-screen composition with one short message. Layer oversized type with the objects, and change the background between beats so every section feels art-directed. If the scene has a main action, the scroll amount is how far that action has gone, and scrolling back reverses it.


Follow these rules the whole way through:


   * One scroll progress value drives every keyframe from one table, with smooth interpolation that keeps moving through the keys and never stops at each one.
   * Every info panel gets a hard pause: the motion holds completely still while its copy is fully visible, for at least half a screen of scrolling.
   * Anything connecting two moving objects is recalculated from them every frame, and reflections change to match the background.
   * Check the motion by recording the page scrolling on the machine's real GPU, using headless Chrome with --use-angle=metal, and going through 20 frames per second of the video. Fix objects passing through each other, anything cropped, text colliding with anything, hard-to-read text and anything that jumps.


After the last beat, the page continues with normal scrolling, starting on the same background color, into the content sections this site needs.


When it's ready, open the running site in a real browser and wait for me. I'll tell you what's wrong, you fix exactly that and open it again, and we repeat until I approve it.



### Method 3 — Single Prompt: Take the Motion from a Site You Like


*(Exact prompt)*


```text
Reference site: https://www.polpharmabiologics.com/
My site: Ember Roasters, a small-batch coffee roaster, for people who care where their beans come from.


Instructions:
Build my site, taking inspiration from the motion of the reference site. The look, the copy and the objects all come from my idea.


1. Setup. Install the reanimate skill into this project and run its setup script: npx skills add NiazMorshed2007/reanimate -a codex -y
2. Record. Write a Playwright script that records the reference site in Chromium at 1440x900: wait 10 seconds on load, sweep the mouse once, then scroll with the mouse wheel about one screen at a time. At each stop, pause 4 seconds, sweep the mouse and drag once. Log the time and scroll position of each stop, and convert the recording to mp4 with ffmpeg. Done when the video reaches the bottom of the page.
3. Read. Go through the recording frame by frame with reanimate's filmstrip tool and write motion.md, one numbered row per animation: what moves, its path, its driver and its role.
   - Driver: it plays once, follows the scroll, moves on its own, or reacts to the pointer. Compare frames a few seconds apart inside a pause: anything still moving there moves on its own.
   - Role: the job it does for the visitor, like "pulls you from the claim into the proof". Done when every animation has a driver and a role.
4. Plan. Write plan.md: my story as sections, as many as their story has, with each animation placed where my page needs the same role, its driver, path and timing unchanged. Add no sections, carousels or timed effects their site doesn't have. Where a role comes back, the animation comes back. Plan the transitions as their own rows, because that is where their site does most of its work: for each one, what arrives, what it covers, and which object carries over from the last section into the next. Each animation moves a native object: the one from my world that plays the part theirs plays, at the same size on screen. When their motion fills the screen, mine fills the screen: the whole page is the stage, never a framed image box or card beside the text. If theirs holds their product, mine holds mine. An object that would fit their site too isn't native yet. Every numbered animation in motion.md gets its own row in plan.md, with its number. Merging two into one, approximating one, or leaving one out needs my yes first. Done when every number in motion.md appears in plan.md with a place and a native object.
5. Build. Name in one sentence the visual idea my page comes from; type, colour and every object follow from it. Build the page the way theirs is built: one full-screen stage pinned in place, every section a layer on it, and one scroll timeline that brings each layer in over the last, so sections hand off to each other instead of scrolling past. An object that crosses sections on their site crosses on mine. Generate the objects with image generation in one consistent style. Rebuild each animation on my objects with reanimate. Keep it smooth: one scroll drives every scroll animation, motion uses moving, scaling, rotating, fading and masking, and shadows and blur are baked into the images. Keep it readable: text sits on the calm part of each frame and leaves before anything moves across it.
6. Check. Go through motion.md number by number and confirm each animation plays on my page. Screenshot every section and every transition at 1440 and 390 wide, and look at each one. Put each one next to the matching frame of the recording: anything smaller, boxed in or tamer than theirs gets rebuilt at their scale. Fix anything unreadable, colliding, blurry or stuttering, and anything that would make someone who knows the reference site call this a copy. Done when every number is confirmed and you have looked at every screenshot. Tell me what's still wrong first, then show me the site.

