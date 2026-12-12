2. Choose the visual direction

Use this direction as the starting point:

- Feel: calm, practical, trustworthy, connected to farming.

- Layout: uncluttered, with one main action per page.

- Images and icons: use only when they help explain something; pair icons with text labels.

- Tone: clear and respectful, without promising that a crop suggestion is guaranteed.


3. Record a starter color palette

Add these colors as a first draft:

Use	Color:
Main green	#245C3A
Light green background	#EAF3EC
Warm soil accent	#8A5A36
Main text	#202820
Secondary text	#526057
Page background	#FFFFFF
Notice background	#FFF4D6
Error text	#A52828


Keep text readable against its background. We’ll check contrast when implementing the UI. Don’t use color alone to indicate an error or result—include a label or short explanation too.

4. Plan typography for English and Hindi

Record these choices:

- Use a simple sans-serif style.
- Choose a font setup that can display both Latin and Devanagari characters.
- Keep body text comfortably readable on a phone.
- Use clear headings and avoid long blocks of text.
- Check that Hindi labels and buttons have enough room; translated text may be longer.
We’ll verify the actual font rendering on your computer and phone when we implement the pages.

5. Set component styles

Describe how these reusable parts should look:
- Primary button: solid main green, clear action text, large enough to tap easily.
- Secondary button: lighter treatment for actions such as “Back” or “Edit details.”
- Input field: visible label above the field, enough height for touch, and an example or help text when needed.
- Notice: gentle background plus an explicit heading such as “Weather unavailable.”
- Result card: crop name, short explanation, and the information used.
- Navigation: easy-to-find page links, with a compact menu on small screens.

6. Plan phone and laptop behavior

Add these layout rules:
- On phones, content stacks in one column and buttons are easy to tap.
- On laptops, content can use the available width without stretching text too far.
- Navigation should adapt to the screen size.
- Forms and results must remain usable without horizontal scrolling.
- The language switch should be visible on every page.

7. Record interaction states

For each button or form action, plan what the user sees in these states:
- Normal
- Hover or keyboard focus
- Loading
- Success
- Error or unavailable