import type { GiphyRandomResponse } from "./data/giphy.data";

const API_KEY: string = "QhH5tyrlkgTsX1rB3zH9n7scaylhUOL7";

const createImageInsideDom = (url: string) => {
    const imgElement = document.createElement('img');
    imgElement.src = url;
    document.body.append(imgElement)
}

const getRandomGif = async (): Promise<string> => {
    const response = await fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`);

    const { data }: GiphyRandomResponse = await response.json();

    return data.images.original.url;
}

getRandomGif().then(createImageInsideDom)

// myRequest
//     .then((response) => response.json()
//         .then(({ data }: GiphyRandomResponse) => {
//             const imageUrl = data.images.original.url;
//             createImageInsideDom(imageUrl)
//         })
//     ).catch((err) => {
//         console.error(err);
//     })