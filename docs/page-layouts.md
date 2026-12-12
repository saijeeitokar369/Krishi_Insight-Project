2. Set layout rules for every page
Use these rules as you plan:
- Design for a phone screen first; it should also work on a computer.
- Keep the language switch easy to find.
- Use short labels, clear buttons, and readable text.
- Give each page one main action.
- Show helpful explanations next to unfamiliar soil or weather fields.
- Don’t rely on color alone to communicate results or warnings.
- Show when weather or location data is unavailable. Let the user enter details manually.

3. Sketch the Home page
Write down the sections in this order:

[KrishiInsight name]                 [English | हिंदी]

[Main heading: Crop guidance for your farm]
[One short explanation]

[Get a crop recommendation]

[How it works]
1. Share or enter your location
2. Add soil details you know
3. Review crop suggestions and explanations

[About] [Help]
The main button should take the farmer to the recommendation form.


4. Sketch the Crop Recommendation page
Plan a simple form with sections:

[Back]       Crop Recommendation       [English | हिंदी]

Location
[Enter village, town, or district]
[Use my location] (optional; requires permission)

Weather
[Weather lookup status]
[Enter weather details manually] (shown if lookup is unavailable)

Soil details
[Soil type, if known]
[pH, if known]
[N, P, K, if known]
[Short help text for each unfamiliar field]

[Get crop suggestions]
Mark soil fields optional if the farmer may not know them. Don’t design the page to invent missing values.


5. Sketch the Results page
Plan for the result to explain itself:
[Back to edit details]                 [English | हिंदी]

Your crop suggestions

[Suggested crop]
[Why it may suit these conditions]

Information used
[Location]
[Weather details and source/status]
[Soil details provided]

[Missing or uncertain information, if any]

[Try different details]
[Save result] (later feature, after storage is built)
The explanation should make clear what information influenced the suggestion. We’ll need dependable data and agricultural validation before treating these suggestions as reliable advice.


6. Sketch History and Help pages
History / Dashboard
[English | हिंदी]

Previous recommendations
[List of saved results, when saving is available]

[Open a result]
For now, this is a planned page. We haven’t built persistent storage, so don’t imply that results are safely saved yet.

Help and About
[English | हिंदी]

How to use KrishiInsight
Where weather information comes from
How crop suggestions are produced
What to do if information is missing or incorrect
How to report a problem
Keep this page honest about data sources and limitations.

Responsive layout: On a phone, sections stack vertically and buttons are easy to tap. On a laptop, content can use wider sections or columns. Nothing should require horizontal scrolling.

Interactive elements: Plan how the language switch, navigation, form fields, help text, location button, validation messages, and results will behave.

Clear feedback: Buttons and fields should show what’s happening—for example, when weather lookup is loading, unavailable, or needs manual entry.

Accessible controls: Make controls usable with a keyboard and give buttons and fields clear labels.