

const dns = require('node:dns').promises;

const searchByTitle = async (title) => {
    try {
        await dns.lookup('www.youtube.com');
    } catch (error) {
        throw new Error('No se pudo resolver www.youtube.com.', {cause: error});
    }

    const yt = await import('youtube-search-without-api-key');
    const videos = await yt.search(title + ' karaokemedia');

    return videos;
}

module.exports = searchByTitle;
