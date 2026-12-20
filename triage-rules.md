# Triage rules

The prototype does not analyse the photo. It looks up the crop and the symptom the farmer chose.
The same table is used in report Appendix B and in `tests/triage.test.js`.

| Crop   | Description selected                      | Problem shown            |
|--------|-------------------------------------------|--------------------------|
| Paddy  | Spindle-shaped spots with grey centres    | Rice blast               |
| Paddy  | Small oval brown spots                    | Brown spot               |
| Paddy  | Yellow patches, no clear spots            | No clear match           |
| Paddy  | I’m not sure                              | No clear match           |
| Tomato | Brown spots with a ring pattern           | Early blight             |
| Tomato | Dark, water-soaked patches                | Late blight              |
| Tomato | Leaves curling up, plant stunted          | Possible leaf curl virus |
| Tomato | I’m not sure                              | No clear match           |
| Chilli | Leaves curling or crinkled                | Chilli leaf curl         |
| Chilli | Round spots with pale grey centres        | Cercospora leaf spot     |
| Chilli | Dark sunken spots on fruit                | Anthracnose of fruit     |
| Chilli | I’m not sure                              | No clear match           |

The spread question ("Are new leaves getting marked within 3 days?") changes only the message:
- Yes: "Act today. The spread looks fast." (red border on the result card)
- No: "Check the same plants again in 2 days."

Every result also shows six safety pictograms and a reminder to see an Agricultural Instructor or plant clinic.
