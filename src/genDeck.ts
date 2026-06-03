import { AnkiDeck, AnkiPackage, AnkiNote } from "@nobody/genanki-deno";
import { MY_MODEL } from "./models.ts";
import postures from './jsons/postures_with_notes.json' with {type: 'json'}

const my_deck = new AnkiDeck(
  2099319713,
  "YogaPoses",
);


for(const posture of postures){

    const [sanskritName, english, ...variation] = posture.text.split(/[—–\/-]/);

    const my_note = new AnkiNote(
        MY_MODEL,
        sanskritName,
        [
            sanskritName,
            `<img src="${posture.imgSrc}">`,
            english,
            variation.join(' '),
            posture.href,
            posture.notes
        ],
    );

    my_deck.add_note(my_note);
}

const yoga_package = new AnkiPackage(my_deck);
yoga_package.media_files = Deno
                            .readDirSync('/media/martincito/freedom/repos/yoga-poses/imgs/low')
                            .map(f => 'imgs/low/' + f.name).toArray()

await yoga_package.write_to_file("yogaposes.apkg");
