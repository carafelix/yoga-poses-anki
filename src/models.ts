import { AnkiModelTemplate } from "@nobody/genanki-deno";

export const Model = AnkiModelTemplate`.card {
  font-size: xx-large;
  text-align: center;
}`;


const notesSection = `
<details>
  <summary>Additional Notes</summary>
  {{AdditionalNotes}}
    </br>
  Source: <a="{{Href}}">{{Href}}</a>
</details>
`;


export const MY_MODEL = new Model(
  1346028008,
  "Basic (and reversed card) (Yoga Postures)",
  0,
  [
    { name: "Sanskrit" },
    { name: "Picture" },
    { name: "English" },
    { name: "Variation" },
    { name: "Href" },
    { name: "AdditionalNotes"}
  ],
  [
    {
      name: "Card 1",
      qfmt: "{{Picture}}",
      afmt: `{{FrontSide}}

            <hr id="answer">

            {{Sanskrit}}</br></br></br>
            
            {{English}}</br>
            {{Variation}}</br>
            ${notesSection}
            `
    },
    {
      name: "Card 2",
      qfmt: "{{Sanskrit}}",
      afmt: `{{FrontSide}}

            <hr id="answer">
            
            {{Picture}}</br></br></br>
            
            {{English}}</br>
            {{Variation}}</br>
            ${notesSection}
            `
    },
  ],
);