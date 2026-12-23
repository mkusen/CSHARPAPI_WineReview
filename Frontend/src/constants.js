export const RoutesNames = {

    HOME: '/',

    REVIEWER_GET_ALL: '/reviewer',
    REVIEWER_GET_BY_ID: '/reviewerById',
    REVIEWER_ADD: '/reviewer/addReviewer', 
    REVIEWER_UPDATE: '/updateReviewer', 

    WINE_GET_ALL: '/wine',
    WINE_GET_BY_ID: '/wineById',
    WINE_ADD: '/wine/addWine',
    WINE_UPDATE: '/updateWine',

    EVENTPLACE_GET_ALL: '/eventplace',
    EVENTPLACE_GET_BY_ID: '/eventplaceById',
    EVENTPLACE_ADD: '/eventplace/addEventPlace',
    EVENTPLACE_UPDATE: '/updateEventPlace',

    
    TASTING_GET_ALL: '/tasting',
    TASTING_GET_BY_ID: '/tastingById',
    TASTING_ADD: '/tasting/addTasting',
    TASTING_UPDATE: '/updateTasting',

    ABOUT: '',

    CYCLIC: '',
    ALCOTEST: ''
};


export const BACKEND_URL = 'https://localhost:7096/api/v1';

export function getWineImageUrl(id) {
    return `${new URL(BACKEND_URL).origin}/images/wines/${id}.png`;
}