import postures from '../jsons/postures.json' with { type: "json" }
import * as imageDownloader from 'npm:image-downloader';
import pLimit from 'npm:p-limit';


const limit = pLimit(3); // max 3 downloads at once

await Promise.all(
  postures.map(posture =>
    limit(() =>
      imageDownloader.image({
        url: posture.imgSrc,
        dest: '/media/martincito/freedom/repos/yoga-poses/imgs/low/',
        timeout: 60000,
      })
    )
  )
);

