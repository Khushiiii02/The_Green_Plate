require('dotenv').config();
const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');

const sampleMenuItems = [
    {
        name: 'French Fries',
        category: 'Starters',
        description: 'Crispy golden potato fries served with ketchup.',
        price: 149,
        rating: 4.5,
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/French_Fries.JPG/500px-French_Fries.JPG'
    },
    {
        name: 'Tomato Soup',
        category: 'Starters',
        description: 'Warm roasted tomato soup with croutons.',
        price: 119,
        rating: 4.6,
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Tomato_soup%2C_plant-based_%2844040252791%29.jpg/500px-Tomato_soup%2C_plant-based_%2844040252791%29.jpg'
    },
    {
        name: 'Veg Biryani',
        category: 'Main Course',
        description: 'Aromatic rice cooked with mixed vegetables and spices.',
        price: 249,
        rating: 4.9,
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/%22Hyderabadi_Dum_Biryani%22.jpg/500px-%22Hyderabadi_Dum_Biryani%22.jpg'
    },
    {
        name: 'Pasta Alfredo',
        category: 'Main Course',
        description: 'Penne pasta in a rich creamy cheese sauce.',
        price: 249,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
    },
    {
        name: 'Margherita Pizza',
        category: 'Main Course',
        description: 'Classic pizza with tomato, mozzarella and fresh basil.',
        price: 299,
        rating: 4.8,
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Neapolitan_pizza_at_Trappica_%2848701940197%29.jpg/500px-Neapolitan_pizza_at_Trappica_%2848701940197%29.jpg'
    },
    {
        name: 'Veggie Burger',
        category: 'Main Course',
        description: 'Crispy vegetable patty, fresh lettuce and our house sauce.',
        price: 199,
        rating: 4.6,
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/%D7%94%D7%9E%D7%91%D7%95%D7%A8%D7%92%D7%A8_%D7%98%D7%91%D7%A2%D7%95%D7%A0%D7%99.jpg/500px-%D7%94%D7%9E%D7%91%D7%95%D7%A8%D7%92%D7%A8_%D7%98%D7%91%D7%A2%D7%95%D7%A0%D7%99.jpg'
    },
    {
        name: 'Chocolate Brownie',
        category: 'Desserts',
        description: 'Warm chocolate brownie served with vanilla ice cream.',
        price: 149,
        rating: 4.9,
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Chocolatebrownie.JPG/500px-Chocolatebrownie.JPG'
    },
    {
        name: 'Cheesecake',
        category: 'Desserts',
        description: 'Classic baked cheesecake with a biscuit base.',
        price: 179,
        rating: 4.8,
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Baked_cheesecake_with_raspberries_and_blueberries.jpg/500px-Baked_cheesecake_with_raspberries_and_blueberries.jpg'
    },
    {
        name: 'Ice Cream Sundae',
        category: 'Desserts',
        description: 'Three scoops of ice cream with chocolate syrup and nuts.',
        price: 129,
        rating: 4.5,
        image: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/StrawberrySundae.jpg'
    },
    {
        name: 'Cold Coffee',
        category: 'Drinks',
        description: 'Chilled blended coffee with milk and sugar.',
        price: 119,
        rating: 4.8,
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Affogato_al_Caffe.jpg/500px-Affogato_al_Caffe.jpg'
    },
    {
        name: 'Fresh Lime Soda',
        category: 'Drinks',
        description: 'Refreshing lime juice with soda, sweet or salted.',
        price: 89,
        rating: 4.5,
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Mint_lemonade.jpg/500px-Mint_lemonade.jpg'
    },
    {
        name: 'Iced Tea',
        category: 'Drinks',
        description: 'Chilled lemon tea served over ice.',
        price: 99,
        rating: 4.4,
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Iced_Tea_from_flickr.jpg/500px-Iced_Tea_from_flickr.jpg'
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected for seeding');
        await MenuItem.deleteMany();
        console.log('Cleared existing menu items');
        await MenuItem.insertMany(sampleMenuItems);
        console.log('Sample menu items seeded successfully!');
        process.exit(0);
    } catch (err) {
        console.error('Seeding error:', err);
        process.exit(1);
    }
};

seedData();
