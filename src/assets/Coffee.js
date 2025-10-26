import Espresso from './images/espresso.jpg';
import Latte from './images/latte.jpg';
import ColdBrew from './images/cold-brew.jpg';


const products = [
    {
        id: 1,
        title: 'Espresso',
        image: Espresso,
        price: 5.99,
        description: 'A strong and bold coffee shot to kickstart your day.'
    },
    {
        id: 2,
        title: 'Latte',
        image: Latte,
        price: 4.99,
        description: 'A creamy blend of espresso and steamed milk.'
    },
    {
        id: 3,
        title: 'Cold Brew',
        image: ColdBrew,
        price: 3.99,
        description: 'Smooth and refreshing cold brewed coffee.'
    }
];

export default products;