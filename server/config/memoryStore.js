/**
 * In-memory data store fallback when MongoDB is not available.
 * Provides a MongoDB-like interface for the app to function.
 */

class MemoryStore {
  constructor() {
    this.users = [];
    this.restaurants = [];
    this.orders = [];
    this.nextId = { user: 1, restaurant: 1, order: 1 };
    this.initialized = false;
  }

  async initialize() {
    if (this.initialized) return;
    
    const bcrypt = require('bcryptjs');
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('admin123', salt);
    const userPassword = await bcrypt.hash('user123', salt);
    const deliveryPassword = await bcrypt.hash('delivery123', salt);

    this.users.push({
      _id: 'user_1',
      name: 'Admin User',
      email: 'admin@foodapp.com',
      password: adminPassword,
      phone: '9876543210',
      role: 'admin',
      isAvailable: true,
      address: { street: 'Admin Office', city: 'Mumbai', state: 'MH', zip: '400001', location: { type: 'Point', coordinates: [72.8777, 19.0760] } },
      orders: [],
      createdAt: new Date()
    });

    this.users.push({
      _id: 'user_2',
      name: 'Test User',
      email: 'user@test.com',
      password: userPassword,
      phone: '9876543211',
      role: 'user',
      isAvailable: true,
      address: { street: '123 Main St', city: 'Mumbai', state: 'MH', zip: '400002', location: { type: 'Point', coordinates: [72.8777, 19.0760] } },
      orders: [],
      createdAt: new Date()
    });

    this.users.push({
      _id: 'user_3',
      name: 'Ramesh Kumar',
      email: 'ramesh@foodapp.com',
      password: deliveryPassword,
      phone: '9876543212',
      role: 'delivery',
      isAvailable: true,
      address: { street: '456 Rider Lane', city: 'Mumbai', state: 'MH', zip: '400003', location: { type: 'Point', coordinates: [72.8777, 19.0760] } },
      orders: [],
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 1: Punjab Grill (North Indian)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_1',
      name: 'Punjab Grill',
      description: 'Authentic North Indian cuisine with rich flavors and aromatic spices. Famous for its buttery gravies and tandoori specials.',
      cuisine: ['North Indian', 'Mughlai', 'Punjabi'],
      address: { street: 'Bandra West', city: 'Mumbai', state: 'MH', zip: '400050' },
      location: { type: 'Point', coordinates: [72.8300, 19.0830] },
      rating: 4.5,
      deliveryFee: 30,
      minOrder: 150,
      estimatedTime: '30-40 min',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_1', name: 'Butter Chicken', description: 'Creamy tomato-based curry with tender chicken chunks', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200', isAvailable: true },
        { _id: 'item_2', name: 'Dal Makhani', description: 'Slow-cooked black lentils with cream and butter', price: 250, category: 'main', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200', isAvailable: true },
        { _id: 'item_3', name: 'Naan Bread', description: 'Tandoor-baked leavened bread', price: 50, category: 'main', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200', isAvailable: true },
        { _id: 'item_4', name: 'Gulab Jamun', description: 'Deep-fried milk solids in rose sugar syrup', price: 120, category: 'dessert', image: 'https://images.unsplash.com/photo-1666190050260-afc0f5fdc9e5?w=200', isAvailable: true },
        { _id: 'item_5', name: 'Mango Lassi', description: 'Creamy yogurt drink blended with mango pulp', price: 150, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
        { _id: 'item_21', name: 'Paneer Tikka', description: 'Marinated cottage cheese grilled in tandoor', price: 280, category: 'starter', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200', isAvailable: true },
        { _id: 'item_22', name: 'Chicken Tikka', description: 'Spiced chicken chunks grilled to perfection', price: 320, category: 'starter', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200', isAvailable: true },
        { _id: 'item_23', name: 'Samosa (2 pcs)', description: 'Crispy pastry filled with spiced potatoes and peas', price: 80, category: 'starter', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200', isAvailable: true },
        { _id: 'item_24', name: 'Palak Paneer', description: 'Cottage cheese in creamy spinach gravy', price: 280, category: 'main', image: 'https://images.unsplash.com/photo-1618449840665-9ed506d73a34?w=200', isAvailable: true },
        { _id: 'item_25', name: 'Chole Bhature', description: 'Spicy chickpea curry with fried bread', price: 220, category: 'main', image: 'https://images.unsplash.com/photo-1626132647523-66f5f5e6a0e0?w=200', isAvailable: true },
        { _id: 'item_26', name: 'Chicken Biryani', description: 'Fragrant basmati rice layered with spiced chicken', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200', isAvailable: true },
        { _id: 'item_27', name: 'Garlic Naan', description: 'Tandoor bread topped with garlic and butter', price: 80, category: 'main', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200', isAvailable: true },
        { _id: 'item_28', name: 'Rasmalai', description: 'Soft paneer dumplings in sweetened milk', price: 180, category: 'dessert', image: 'https://images.unsplash.com/photo-1666190050260-afc0f5fdc9e5?w=200', isAvailable: true },
        { _id: 'item_29', name: 'Masala Chai', description: 'Spiced Indian tea with ginger and cardamom', price: 60, category: 'beverage', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200', isAvailable: true },
        { _id: 'item_30', name: 'Rogan Josh', description: 'Kashmiri lamb curry with aromatic spices', price: 420, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_149', name: 'Malai Kofta', description: 'Creamy cottage cheese dumplings in rich gravy', price: 300, category: 'main', image: 'https://images.unsplash.com/photo-1618449840665-9ed506d73a34?w=200', isAvailable: true },
        { _id: 'item_150', name: 'Shahi Paneer', description: 'Rich Mughlai paneer in creamy cashew gravy', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1618449840665-9ed506d73a34?w=200', isAvailable: true },
        { _id: 'item_151', name: 'Tandoori Chicken (Full)', description: 'Whole spring chicken marinated in tandoori spices', price: 520, category: 'main', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200', isAvailable: true },
        { _id: 'item_152', name: 'Lacha Paratha', description: 'Multi-layered whole wheat paratha with ghee', price: 70, category: 'main', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200', isAvailable: true },
        { _id: 'item_153', name: 'Jeera Rice', description: 'Fragrant basmati rice tempered with cumin seeds', price: 180, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_154', name: 'Shrikhand', description: 'Sweetened strained yogurt with saffron and nuts', price: 160, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 2: Sushi Paradise (Japanese)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_2',
      name: 'Sushi Paradise',
      description: 'Premium Japanese sushi and sashimi, fresh from the ocean. Chef special rolls and authentic Japanese delicacies.',
      cuisine: ['Japanese', 'Sushi', 'Asian'],
      address: { street: 'Colaba Causeway', city: 'Mumbai', state: 'MH', zip: '400005' },
      location: { type: 'Point', coordinates: [72.8320, 18.9200] },
      rating: 4.7,
      deliveryFee: 40,
      minOrder: 300,
      estimatedTime: '35-50 min',
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_6', name: 'California Roll', description: 'Crab, avocado, cucumber inside-out roll', price: 450, category: 'main', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200', isAvailable: true },
        { _id: 'item_7', name: 'Salmon Nigiri', description: 'Fresh salmon over hand-pressed seasoned rice', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=200', isAvailable: true },
        { _id: 'item_8', name: 'Edamame', description: 'Steamed soybeans with sea salt', price: 180, category: 'starter', image: 'https://images.unsplash.com/photo-1564093497595-593b96d80171?w=200', isAvailable: true },
        { _id: 'item_9', name: 'Mochi Ice Cream', description: 'Japanese rice cake with ice cream filling', price: 200, category: 'dessert', image: 'https://images.unsplash.com/photo-1606318801954-d46d46d0820a?w=200', isAvailable: true },
        { _id: 'item_10', name: 'Green Tea', description: 'Traditional Japanese green tea', price: 100, category: 'beverage', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200', isAvailable: true },
        { _id: 'item_36', name: 'Miso Soup', description: 'Soybean paste soup with tofu, seaweed and scallions', price: 150, category: 'starter', image: 'https://images.unsplash.com/photo-1607301405390-d831c242f59f?w=200', isAvailable: true },
        { _id: 'item_37', name: 'Gyoza (6 pcs)', description: 'Pan-fried pork and vegetable dumplings', price: 320, category: 'starter', image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=200', isAvailable: true },
        { _id: 'item_38', name: 'Tempura Prawns', description: 'Crispy battered shrimp with tempura dipping sauce', price: 380, category: 'starter', image: 'https://images.unsplash.com/photo-1615361200141-f45040f367be?w=200', isAvailable: true },
        { _id: 'item_39', name: 'Dragon Roll', description: 'Eel and avocado roll with sweet eel sauce', price: 520, category: 'main', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200', isAvailable: true },
        { _id: 'item_40', name: 'Spicy Tuna Roll', description: 'Fresh tuna with spicy mayo and cucumber', price: 480, category: 'main', image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=200', isAvailable: true },
        { _id: 'item_41', name: 'Udon Noodles', description: 'Thick wheat noodles in hot broth with vegetables', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=200', isAvailable: true },
        { _id: 'item_42', name: 'Teriyaki Chicken', description: 'Grilled chicken glazed with sweet teriyaki sauce', price: 420, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_43', name: 'Matcha Cake', description: 'Green tea flavored layered cake with cream', price: 280, category: 'dessert', image: 'https://images.unsplash.com/photo-1606318801954-d46d46d0820a?w=200', isAvailable: true },
        { _id: 'item_44', name: 'Sake (Warm)', description: 'Traditional Japanese rice wine served warm', price: 450, category: 'beverage', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200', isAvailable: true },
        { _id: 'item_45', name: 'Matcha Latte', description: 'Creamy green tea latte with frothed milk', price: 200, category: 'beverage', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200', isAvailable: true },
        { _id: 'item_155', name: 'Sashimi Platter', description: 'Assorted fresh raw fish slices with wasabi and soy', price: 680, category: 'main', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200', isAvailable: true },
        { _id: 'item_156', name: 'Chicken Katsu Curry', description: 'Japanese panko-crusted chicken with curry sauce', price: 380, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_157', name: 'Tamagoyaki', description: 'Japanese layered omelette with dashi broth', price: 180, category: 'starter', image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=200', isAvailable: true },
        { _id: 'item_158', name: 'Yakitori (4 pcs)', description: 'Grilled chicken skewers with teriyaki glaze', price: 280, category: 'starter', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=200', isAvailable: true },
        { _id: 'item_159', name: 'Japanese Cheesecake', description: 'Fluffy and jiggly Japanese cotton cheesecake', price: 320, category: 'dessert', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 3: Pizza Planet (Italian)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_3',
      name: 'Pizza Planet',
      description: 'Wood-fired pizzas with fresh toppings and craft beer. Authentic Italian recipes passed down generations.',
      cuisine: ['Italian', 'Pizza', 'Fast Food'],
      address: { street: 'Andheri West', city: 'Mumbai', state: 'MH', zip: '400053' },
      location: { type: 'Point', coordinates: [72.8540, 19.1360] },
      rating: 4.3,
      deliveryFee: 20,
      minOrder: 200,
      estimatedTime: '25-35 min',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_11', name: 'Margherita Pizza', description: 'Classic mozzarella, tomato, fresh basil', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200', isAvailable: true },
        { _id: 'item_12', name: 'Pepperoni Pizza', description: 'Loaded with spicy pepperoni slices and mozzarella', price: 420, category: 'main', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200', isAvailable: true },
        { _id: 'item_13', name: 'Garlic Bread', description: 'Toasted bread with garlic butter and herbs', price: 150, category: 'starter', image: 'https://images.unsplash.com/photo-1619535860434-ba1d4fa1b38a?w=200', isAvailable: true },
        { _id: 'item_14', name: 'Tiramisu', description: 'Classic Italian coffee-flavored layered dessert', price: 250, category: 'dessert', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=200', isAvailable: true },
        { _id: 'item_15', name: 'Coca-Cola', description: 'Chilled 330ml can', price: 60, category: 'beverage', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200', isAvailable: true },
        { _id: 'item_49', name: 'Bruschetta', description: 'Toasted bread topped with tomato, basil and olive oil', price: 200, category: 'starter', image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=200', isAvailable: true },
        { _id: 'item_50', name: 'Mozzarella Sticks', description: 'Crispy fried mozzarella with marinara sauce', price: 220, category: 'starter', image: 'https://images.unsplash.com/photo-1531749668029-2db88e4276b1?w=200', isAvailable: true },
        { _id: 'item_51', name: 'BBQ Chicken Pizza', description: 'Smokey BBQ chicken with red onions and cilantro', price: 480, category: 'main', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200', isAvailable: true },
        { _id: 'item_52', name: 'Farmhouse Pizza', description: 'Bell peppers, mushrooms, olives, onions and corn', price: 420, category: 'main', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200', isAvailable: true },
        { _id: 'item_53', name: 'Pasta Alfredo', description: 'Creamy white sauce pasta with parmesan cheese', price: 380, category: 'main', image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=200', isAvailable: true },
        { _id: 'item_54', name: 'Lasagna', description: 'Layered pasta with meat sauce, ricotta and cheese', price: 420, category: 'main', image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=200', isAvailable: true },
        { _id: 'item_55', name: 'Panna Cotta', description: 'Italian cream dessert with berry compote', price: 280, category: 'dessert', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200', isAvailable: true },
        { _id: 'item_56', name: 'Cannoli', description: 'Crispy pastry shell with sweet ricotta filling', price: 220, category: 'dessert', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200', isAvailable: true },
        { _id: 'item_57', name: 'Fresh Lemonade', description: 'Freshly squeezed lemonade with mint leaves', price: 120, category: 'beverage', image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=200', isAvailable: true },
        { _id: 'item_58', name: 'Espresso', description: 'Strong Italian coffee shot', price: 100, category: 'beverage', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=200', isAvailable: true },
        { _id: 'item_160', name: 'Four Cheese Pizza', description: 'Mozzarella, parmesan, gorgonzola and ricotta blend', price: 480, category: 'main', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200', isAvailable: true },
        { _id: 'item_161', name: 'Veggie Supreme Pizza', description: 'Loaded with bell peppers, mushrooms, olives and onions', price: 420, category: 'main', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200', isAvailable: true },
        { _id: 'item_162', name: 'Minestrone Soup', description: 'Hearty Italian vegetable soup with pasta', price: 200, category: 'starter', image: 'https://images.unsplash.com/photo-1607301405390-d831c242f59f?w=200', isAvailable: true },
        { _id: 'item_163', name: 'Caprese Salad', description: 'Fresh mozzarella, tomato and basil with balsamic glaze', price: 280, category: 'starter', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200', isAvailable: true },
        { _id: 'item_164', name: 'Gelato (3 scoops)', description: 'Authentic Italian ice cream - assorted flavors', price: 220, category: 'dessert', image: 'https://images.unsplash.com/photo-1505394033641-40c19ad662d1?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 4: Dragon Wok (Chinese)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_4',
      name: 'Dragon Wok',
      description: 'Spicy Szechuan and Cantonese dishes wok-tossed to perfection. Bold flavors with fresh ingredients.',
      cuisine: ['Chinese', 'Szechuan', 'Asian'],
      address: { street: 'Powai', city: 'Mumbai', state: 'MH', zip: '400076' },
      location: { type: 'Point', coordinates: [72.9080, 19.1170] },
      rating: 4.1,
      deliveryFee: 25,
      minOrder: 180,
      estimatedTime: '30-45 min',
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_16', name: 'Kung Pao Chicken', description: 'Spicy stir-fried chicken with peanuts and chillies', price: 280, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_17', name: 'Egg Fried Rice', description: 'Wok-tossed rice with egg, vegetables and soy sauce', price: 200, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_18', name: 'Spring Rolls (6 pcs)', description: 'Crispy vegetable spring rolls with dipping sauce', price: 180, category: 'starter', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=200', isAvailable: true },
        { _id: 'item_19', name: 'Dim Sum Basket', description: 'Assorted steamed dumplings - 6 pieces', price: 320, category: 'starter', image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=200', isAvailable: true },
        { _id: 'item_20', name: 'Jasmine Tea', description: 'Fragrant jasmine green tea - pot', price: 80, category: 'beverage', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200', isAvailable: true },
        { _id: 'item_61', name: 'Wonton Soup', description: 'Clear broth with chicken wontons and vegetables', price: 220, category: 'starter', image: 'https://images.unsplash.com/photo-1607301405390-d831c242f59f?w=200', isAvailable: true },
        { _id: 'item_62', name: 'Sweet & Sour Pork', description: 'Crispy pork in tangy sweet and sour sauce', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_63', name: 'Mapo Tofu', description: 'Spicy Szechuan tofu with minced pork and chillies', price: 260, category: 'main', image: 'https://images.unsplash.com/photo-1582452919408-aca5172134a8?w=200', isAvailable: true },
        { _id: 'item_64', name: 'Chicken Chow Mein', description: 'Stir-fried noodles with chicken and vegetables', price: 280, category: 'main', image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=200', isAvailable: true },
        { _id: 'item_65', name: 'Peking Duck', description: 'Crispy duck with pancakes, hoisin sauce and spring onions', price: 680, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_66', name: 'Singapore Noodles', description: 'Curry flavored rice noodles with shrimp and peppers', price: 300, category: 'main', image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=200', isAvailable: true },
        { _id: 'item_67', name: 'Fried Ice Cream', description: 'Crispy coated vanilla ice cream with chocolate sauce', price: 200, category: 'dessert', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200', isAvailable: true },
        { _id: 'item_68', name: 'Lychee Cooler', description: 'Chilled lychee drink with mint leaves', price: 130, category: 'beverage', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200', isAvailable: true },
        { _id: 'item_69', name: 'Tsingtao Beer', description: 'Imported Chinese beer - 330ml', price: 200, category: 'beverage', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 5: Madras Cafe (South Indian) - NEW
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_5',
      name: 'Madras Cafe',
      description: 'Authentic South Indian food with crispy dosas, fluffy idlis, and aromatic filter coffee. Taste of Kerala, Tamil Nadu & Karnataka.',
      cuisine: ['South Indian', 'Kerala', 'Healthy', 'Vegetarian'],
      address: { street: 'Matunga East', city: 'Mumbai', state: 'MH', zip: '400019' },
      location: { type: 'Point', coordinates: [72.8560, 19.0190] },
      rating: 4.6,
      deliveryFee: 25,
      minOrder: 100,
      estimatedTime: '20-35 min',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_70', name: 'Masala Dosa', description: 'Crispy rice crepe filled with spiced potato filling', price: 150, category: 'main', image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=200', isAvailable: true },
        { _id: 'item_71', name: 'Plain Dosa', description: 'Crispy golden rice crepe with coconut chutney', price: 110, category: 'main', image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=200', isAvailable: true },
        { _id: 'item_72', name: 'Idli (2 pcs)', description: 'Steamed rice cakes served with sambhar and chutney', price: 80, category: 'main', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200', isAvailable: true },
        { _id: 'item_73', name: 'Medu Vada (3 pcs)', description: 'Crispy lentil donuts with sambhar and chutney', price: 100, category: 'starter', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200', isAvailable: true },
        { _id: 'item_74', name: 'Uttapam', description: 'Thick rice pancake topped with onions, tomatoes, chillies', price: 140, category: 'main', image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=200', isAvailable: true },
        { _id: 'item_75', name: 'Rava Dosa', description: 'Crispy semolina crepe with ghee and chutney', price: 160, category: 'main', image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=200', isAvailable: true },
        { _id: 'item_76', name: 'Chettinad Chicken', description: 'Spicy traditional chicken curry from Tamil Nadu', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_77', name: 'Sambhar Rice', description: 'Rice mixed with lentil vegetable stew', price: 200, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_78', name: 'Lemon Rice', description: 'Tangy tempered rice with peanuts and curry leaves', price: 150, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_79', name: 'Coconut Rice', description: 'Fragrant rice cooked with fresh coconut', price: 170, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_80', name: 'Payasam', description: 'Creamy rice and milk pudding with cardamom and nuts', price: 140, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_81', name: 'Filter Coffee', description: 'Traditional South Indian metal filter coffee', price: 70, category: 'beverage', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=200', isAvailable: true },
        { _id: 'item_82', name: 'Fresh Coconut Water', description: 'Chilled tender coconut water', price: 70, category: 'beverage', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200', isAvailable: true },
        { _id: 'item_83', name: 'Buttermilk (Chaas)', description: 'Spiced yogurt drink with fresh curry leaves', price: 50, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 6: Burger Barn (American/Fast Food) - NEW
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_6',
      name: 'Burger Barn',
      description: 'Juicy gourmet burgers, crispy fries, and thick shakes. The ultimate American diner experience delivered to your door.',
      cuisine: ['American', 'Burgers', 'Fast Food'],
      address: { street: 'Linking Road, Bandra West', city: 'Mumbai', state: 'MH', zip: '400050' },
      location: { type: 'Point', coordinates: [72.8330, 19.0600] },
      rating: 4.2,
      deliveryFee: 20,
      minOrder: 150,
      estimatedTime: '20-30 min',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_84', name: 'Classic Cheeseburger', description: 'Angus beef patty with cheddar, lettuce, tomato, and special sauce', price: 250, category: 'main', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200', isAvailable: true },
        { _id: 'item_85', name: 'Bacon Double Burger', description: 'Double beef patty with crispy bacon and BBQ sauce', price: 380, category: 'main', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=200', isAvailable: true },
        { _id: 'item_86', name: 'Grilled Chicken Burger', description: 'Marinated chicken breast with avocado and lettuce', price: 290, category: 'main', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200', isAvailable: true },
        { _id: 'item_87', name: 'Veggie Burger', description: 'Plant-based patty with fresh veggies and vegan mayo', price: 220, category: 'main', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=200', isAvailable: true },
        { _id: 'item_88', name: 'French Fries (Large)', description: 'Golden crispy fries seasoned with herbs', price: 120, category: 'starter', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200', isAvailable: true },
        { _id: 'item_89', name: 'Onion Rings (8 pcs)', description: 'Crispy battered onion rings with dip', price: 150, category: 'starter', image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=200', isAvailable: true },
        { _id: 'item_90', name: 'Chicken Wings (6 pcs)', description: 'Spicy buffalo wings with blue cheese dip', price: 280, category: 'starter', image: 'https://images.unsplash.com/photo-1608039829572-9c997b0c926b?w=200', isAvailable: true },
        { _id: 'item_91', name: 'Chocolate Shake', description: 'Thick and creamy chocolate milkshake', price: 200, category: 'beverage', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=200', isAvailable: true },
        { _id: 'item_92', name: 'Strawberry Shake', description: 'Fresh strawberry milkshake with whipped cream', price: 200, category: 'beverage', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=200', isAvailable: true },
        { _id: 'item_93', name: 'Nachos Supreme', description: 'Tortilla chips with cheese sauce, jalapenos, and salsa', price: 250, category: 'starter', image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=200', isAvailable: true },
        { _id: 'item_94', name: 'Brownie Sundae', description: 'Warm chocolate brownie with vanilla ice cream', price: 220, category: 'dessert', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200', isAvailable: true },
        { _id: 'item_95', name: 'Pepsi', description: 'Chilled 330ml can', price: 50, category: 'beverage', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 7: Tandoori Nights (Mughlai/Tandoor) - NEW
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_7',
      name: 'Tandoori Nights',
      description: 'Exquisite Mughlai cuisine and tandoori specials. Royal flavors from the kitchens of Awadh.',
      cuisine: ['Mughlai', 'Tandoor', 'North Indian', 'Biryani'],
      address: { street: 'Colaba, Mumbai', city: 'Mumbai', state: 'MH', zip: '400005' },
      location: { type: 'Point', coordinates: [72.8310, 18.9120] },
      rating: 4.4,
      deliveryFee: 35,
      minOrder: 200,
      estimatedTime: '35-50 min',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_96', name: 'Tandoori Chicken (Half)', description: 'Whole chicken marinated in yogurt and spices, cooked in tandoor', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200', isAvailable: true },
        { _id: 'item_97', name: 'Chicken Seekh Kabab', description: 'Minced chicken kebab with herbs and spices', price: 280, category: 'starter', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200', isAvailable: true },
        { _id: 'item_98', name: 'Mutton Biryani', description: 'Hyderabadi style mutton biryani with saffron and fried onions', price: 420, category: 'main', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200', isAvailable: true },
        { _id: 'item_99', name: 'Chicken Rezala', description: 'Bengali style white chicken curry with poppy seed paste', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200', isAvailable: true },
        { _id: 'item_100', name: 'Mutton Rogan Josh', description: 'Kashmiri mutton curry with aromatic red spices', price: 450, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_101', name: 'Chicken Korma', description: 'Rich and creamy chicken curry with cashew paste', price: 300, category: 'main', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200', isAvailable: true },
        { _id: 'item_102', name: 'Dal Tadka', description: 'Yellow lentils tempered with ghee, garlic and cumin', price: 200, category: 'main', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200', isAvailable: true },
        { _id: 'item_103', name: 'Sheer Khurma', description: 'Vermicelli pudding with dates, nuts and saffron', price: 180, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_104', name: 'Roomali Roti', description: 'Paper thin hand-stretched bread', price: 30, category: 'main', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200', isAvailable: true },
        { _id: 'item_105', name: 'Biryan Rice (Plain)', description: 'Fragrant basmati rice with herbs', price: 150, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_106', name: 'Kheer', description: 'Slow-cooked rice pudding with cardamom', price: 150, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_107', name: 'Lassi (Sweet/Salted)', description: 'Traditional yogurt drink', price: 120, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 8: Waffle House (Desserts/Cafe) - NEW
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_8',
      name: 'Waffle House',
      description: 'Belgian waffles, loaded fries, and indulgent desserts. The perfect spot for dessert cravings and cafe treats.',
      cuisine: ['Desserts', 'Cafe', 'Belgian', 'Bakery'],
      address: { street: 'Juhu Tara Road', city: 'Mumbai', state: 'MH', zip: '400049' },
      location: { type: 'Point', coordinates: [72.8280, 19.0880] },
      rating: 4.3,
      deliveryFee: 30,
      minOrder: 200,
      estimatedTime: '25-35 min',
      image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_108', name: 'Classic Belgian Waffle', description: 'Crispy golden waffle with maple syrup and butter', price: 250, category: 'main', image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=200', isAvailable: true },
        { _id: 'item_109', name: 'Chocolate Waffle', description: 'Belgian waffle with Nutella, chocolate sauce, and strawberries', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=200', isAvailable: true },
        { _id: 'item_110', name: 'Ice Cream Waffle', description: 'Waffle topped with vanilla ice cream and caramel', price: 350, category: 'dessert', image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=200', isAvailable: true },
        { _id: 'item_111', name: 'Loaded Nachos', description: 'Nachos with cheese, sour cream, guacamole, and salsa', price: 280, category: 'starter', image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=200', isAvailable: true },
        { _id: 'item_112', name: 'Peri Peri Fries', description: 'Crispy fries tossed in peri peri seasoning', price: 180, category: 'starter', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200', isAvailable: true },
        { _id: 'item_113', name: 'Chocolate Brownie', description: 'Warm fudgy brownie with vanilla ice cream', price: 250, category: 'dessert', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200', isAvailable: true },
        { _id: 'item_114', name: 'Cheesecake (Blueberry)', description: 'New York style baked cheesecake with blueberry topping', price: 300, category: 'dessert', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=200', isAvailable: true },
        { _id: 'item_115', name: 'Cold Coffee', description: 'Blended iced coffee with cream', price: 180, category: 'beverage', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200', isAvailable: true },
        { _id: 'item_116', name: 'Hot Chocolate', description: 'Rich and creamy hot chocolate with marshmallows', price: 200, category: 'beverage', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200', isAvailable: true },
        { _id: 'item_117', name: 'Smoothie Bowl', description: 'Acai smoothie topped with granola, fruits, and seeds', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=200', isAvailable: true },
        { _id: 'item_118', name: 'Fruit Pancakes', description: 'Fluffy pancakes with fresh fruits and honey', price: 280, category: 'main', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=200', isAvailable: true },
        { _id: 'item_119', name: 'Mango Smoothie', description: 'Fresh mango blended with yogurt', price: 200, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
        { _id: 'item_120', name: 'Bottled Water', description: '1 liter packaged drinking water', price: 30, category: 'beverage', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 9: Thai Orchid (Thai/Asian) - NEW
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_9',
      name: 'Thai Orchid',
      description: 'Exquisite Thai cuisine with authentic flavors. Fresh herbs, coconut milk, and aromatic spices straight from Thailand.',
      cuisine: ['Thai', 'Asian', 'Malaysian'],
      address: { street: 'Worli Sea Face', city: 'Mumbai', state: 'MH', zip: '400018' },
      location: { type: 'Point', coordinates: [72.8170, 19.0020] },
      rating: 4.5,
      deliveryFee: 40,
      minOrder: 250,
      estimatedTime: '35-50 min',
      image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_121', name: 'Tom Yum Soup', description: 'Hot and sour Thai soup with shrimp and mushrooms', price: 280, category: 'starter', image: 'https://images.unsplash.com/photo-1607301405390-d831c242f59f?w=200', isAvailable: true },
        { _id: 'item_122', name: 'Spring Rolls (Thai)', description: 'Fresh rice paper rolls with shrimp, herbs and peanut sauce', price: 250, category: 'starter', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=200', isAvailable: true },
        { _id: 'item_123', name: 'Pad Thai Noodles', description: 'Stir-fried rice noodles with shrimp, tofu and tamarind sauce', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=200', isAvailable: true },
        { _id: 'item_124', name: 'Green Curry (Chicken)', description: 'Aromatic green curry with coconut milk, basil and bamboo shoots', price: 380, category: 'main', image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=200', isAvailable: true },
        { _id: 'item_125', name: 'Red Curry (Vegetable)', description: 'Spicy red curry with vegetables and jasmine rice', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=200', isAvailable: true },
        { _id: 'item_126', name: 'Massaman Curry', description: 'Rich mild curry with potatoes, peanuts and chicken', price: 400, category: 'main', image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=200', isAvailable: true },
        { _id: 'item_127', name: 'Thai Fried Rice', description: 'Jasmine rice stir-fried with shrimp, egg and Thai basil', price: 280, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_128', name: 'Satay Chicken (4 pcs)', description: 'Grilled chicken skewers with peanut dipping sauce', price: 300, category: 'starter', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=200', isAvailable: true },
        { _id: 'item_129', name: 'Papaya Salad (Som Tam)', description: 'Shredded green papaya with chilli, lime and peanuts', price: 200, category: 'starter', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=200', isAvailable: true },
        { _id: 'item_130', name: 'Mango Sticky Rice', description: 'Sweet sticky rice with fresh mango and coconut cream', price: 250, category: 'dessert', image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=200', isAvailable: true },
        { _id: 'item_131', name: 'Coconut Ice Cream', description: 'Creamy coconut ice cream with crushed peanuts', price: 180, category: 'dessert', image: 'https://images.unsplash.com/photo-1505394033641-40c19ad662d1?w=200', isAvailable: true },
        { _id: 'item_132', name: 'Thai Iced Tea', description: 'Sweet and creamy Thai tea with condensed milk', price: 150, category: 'beverage', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200', isAvailable: true },
        { _id: 'item_133', name: 'Coconut Water', description: 'Fresh young coconut water', price: 100, category: 'beverage', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200', isAvailable: true },
        { _id: 'item_134', name: 'Jasmine Rice', description: 'Steamed fragrant jasmine rice', price: 100, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 10: Healthy Bowl (Salads/Healthy) - NEW
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_10',
      name: 'Healthy Bowl',
      description: 'Fresh salads, nourishing bowls, and cold-pressed juices. Clean eating made delicious and convenient.',
      cuisine: ['Healthy', 'Salads', 'Juices', 'Continental'],
      address: { street: 'BKC, Bandra Kurla Complex', city: 'Mumbai', state: 'MH', zip: '400051' },
      location: { type: 'Point', coordinates: [72.8680, 19.0670] },
      rating: 4.4,
      deliveryFee: 30,
      minOrder: 200,
      estimatedTime: '20-30 min',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_135', name: 'Caesar Salad', description: 'Romaine lettuce, parmesan, croutons with Caesar dressing', price: 280, category: 'main', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=200', isAvailable: true },
        { _id: 'item_136', name: 'Greek Salad', description: 'Tomatoes, cucumber, olives, feta with lemon dressing', price: 300, category: 'main', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200', isAvailable: true },
        { _id: 'item_137', name: 'Quinoa Power Bowl', description: 'Quinoa with roasted veggies, avocado, and tahini dressing', price: 380, category: 'main', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200', isAvailable: true },
        { _id: 'item_138', name: 'Buddha Bowl', description: 'Brown rice, sweet potato, chickpeas, kale and hummus', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200', isAvailable: true },
        { _id: 'item_139', name: 'Grilled Chicken Salad', description: 'Mixed greens with grilled chicken, cherry tomatoes, and balsamic', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200', isAvailable: true },
        { _id: 'item_140', name: 'Avocado Toast', description: 'Sourdough bread with mashed avocado, cherry tomatoes and seeds', price: 250, category: 'main', image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=200', isAvailable: true },
        { _id: 'item_141', name: 'Fruit Bowl', description: 'Fresh seasonal fruits with honey and mint', price: 200, category: 'dessert', image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=200', isAvailable: true },
        { _id: 'item_142', name: 'Green Smoothie', description: 'Spinach, banana, apple, and ginger', price: 180, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
        { _id: 'item_143', name: 'Protein Shake (Chocolate)', description: 'Whey protein with banana, peanut butter and almond milk', price: 280, category: 'beverage', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=200', isAvailable: true },
        { _id: 'item_144', name: 'Cold Pressed Juice', description: 'Fresh orange, carrot, and ginger juice', price: 200, category: 'beverage', image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=200', isAvailable: true },
        { _id: 'item_145', name: 'Detox Water', description: 'Infused water with cucumber, mint, and lemon', price: 80, category: 'beverage', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200', isAvailable: true },
        { _id: 'item_146', name: 'Granola Parfait', description: 'Layered yogurt, granola, and fresh berries', price: 250, category: 'dessert', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200', isAvailable: true },
        { _id: 'item_147', name: 'Hummus with Pita', description: 'Creamy hummus with warm pita bread and veggies', price: 200, category: 'starter', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
        { _id: 'item_148', name: 'Mushroom Soup', description: 'Creamy mushroom soup with truffle oil', price: 220, category: 'starter', image: 'https://images.unsplash.com/photo-1607301405390-d831c242f59f?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 11: Shahi Darbar - Delhi (Mughlai/Street Food)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_11',
      name: 'Shahi Darbar',
      description: 'Royal Mughlai cuisine in the heart of Old Delhi. Famous for its buttery kebabs, biryanis, and street food classics since 1985.',
      cuisine: ['Mughlai', 'Street Food', 'North Indian', 'Biryani'],
      address: { street: 'Chandni Chowk', city: 'Delhi', state: 'DL', zip: '110006' },
      location: { type: 'Point', coordinates: [77.2310, 28.6560] },
      rating: 4.6,
      deliveryFee: 30,
      minOrder: 150,
      estimatedTime: '30-45 min',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
      isOpen: true,
      menu: [

        { _id: 'item_166', name: 'Chicken Changezi', description: 'Mughlai chicken curry with aromatic whole spices', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200', isAvailable: true },
        { _id: 'item_167', name: 'Galouti Kebab (6 pcs)', description: 'Melt-in-mouth minced lamb kebabs with royal spices', price: 350, category: 'starter', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200', isAvailable: true },
        { _id: 'item_168', name: 'Chicken Biryani (Hyderabadi)', description: 'Fragrant layered biryani with spiced chicken and saffron', price: 380, category: 'main', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200', isAvailable: true },
        { _id: 'item_169', name: 'Chole Bhature', description: 'Spicy chickpea curry with fried puffed bread', price: 180, category: 'main', image: 'https://images.unsplash.com/photo-1626132647523-66f5f5e6a0e0?w=200', isAvailable: true },
        { _id: 'item_170', name: 'Aloo Tikki Chaat', description: 'Crispy potato patties with chutneys and yogurt', price: 120, category: 'starter', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200', isAvailable: true },
        { _id: 'item_171', name: 'Mutton Seekh Kebab', description: 'Spiced minced mutton skewers grilled in tandoor', price: 320, category: 'starter', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200', isAvailable: true },
        { _id: 'item_172', name: 'Nihari', description: 'Slow-cooked mutton stew with bone marrow', price: 400, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_173', name: 'Kheer (Delhi Style)', description: 'Creamy rice pudding with dry fruits and cardamom', price: 150, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_174', name: 'Jalebi (4 pcs)', description: 'Crispy orange spirals soaked in sugar syrup', price: 100, category: 'dessert', image: 'https://images.unsplash.com/photo-1666190050260-afc0f5fdc9e5?w=200', isAvailable: true },
        { _id: 'item_175', name: 'Sweet Lassi', description: 'Thick chilled yogurt drink with saffron', price: 130, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
        { _id: 'item_176', name: 'Kulhad Chai', description: 'Traditional spiced tea served in clay pot', price: 50, category: 'beverage', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 12: Namma Bengaluru Cafe - Bangalore (South Indian/Cafe)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_12',
      name: 'Namma Bengaluru Cafe',
      description: 'Bangalore\'s favorite cafe serving authentic South Indian filter coffee, crispy dosas, and fusion food. A perfect blend of tradition and modern cafe culture.',
      cuisine: ['South Indian', 'Cafe', 'Healthy', 'Continental'],
      address: { street: 'Indiranagar, 100 Feet Road', city: 'Bangalore', state: 'KA', zip: '560038' },
      location: { type: 'Point', coordinates: [77.6400, 12.9710] },
      rating: 4.5,
      deliveryFee: 25,
      minOrder: 150,
      estimatedTime: '25-35 min',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_177', name: 'Filter Coffee', description: 'Authentic South Indian metal filter coffee', price: 80, category: 'beverage', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=200', isAvailable: true },
        { _id: 'item_178', name: 'Masala Dosa (Giant)', description: 'Extra large crispy dosa with potato filling', price: 180, category: 'main', image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=200', isAvailable: true },
        { _id: 'item_179', name: 'Pongal & Sambhar', description: 'Savory rice and lentil porridge with ghee', price: 150, category: 'main', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200', isAvailable: true },
        { _id: 'item_180', name: 'Bisi Bele Bath', description: 'Spicy Karnataka style rice with lentils and vegetables', price: 170, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_181', name: 'Ragi Mudde', description: 'Finger millet balls with sambhar and chutney', price: 140, category: 'main', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200', isAvailable: true },
        { _id: 'item_182', name: 'Mysore Pak', description: 'Famous Mysore sweet made with ghee and gram flour', price: 120, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_183', name: 'Club Sandwich', description: 'Classic Bangalore style club sandwich with fries', price: 250, category: 'main', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=200', isAvailable: true },
        { _id: 'item_184', name: 'Cold Coffee with Ice Cream', description: 'Blended cold coffee topped with vanilla ice cream', price: 200, category: 'beverage', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200', isAvailable: true },
        { _id: 'item_185', name: 'Idli & Vada Combo', description: '2 idlis + 2 vadas with sambhar and chutneys', price: 130, category: 'main', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200', isAvailable: true },
        { _id: 'item_186', name: 'Mango Lassi', description: 'Thick mango yogurt shake', price: 160, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
        { _id: 'item_187', name: 'Chicken Sandwich', description: 'Grilled chicken sandwich with cheese and veggies', price: 280, category: 'main', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=200', isAvailable: true },
        { _id: 'item_188', name: 'Brownie with Ice Cream', description: 'Warm chocolate brownie with vanilla scoop', price: 250, category: 'dessert', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 13: Kolhapuri Tadka - Pune (Maharashtrian)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_13',
      name: 'Kolhapuri Tadka',
      description: 'Authentic Maharashtrian and Kolhapuri cuisine with bold spices and fiery red curries. A true taste of Maharashtra.',
      cuisine: ['Maharashtrian', 'Kolhapuri', 'Indian', 'Street Food'],
      address: { street: 'FC Road, Shivajinagar', city: 'Pune', state: 'MH', zip: '411004' },
      location: { type: 'Point', coordinates: [73.8560, 18.5320] },
      rating: 4.3,
      deliveryFee: 20,
      minOrder: 120,
      estimatedTime: '25-40 min',
      image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_189', name: 'Kolhapuri Chicken', description: 'Fiery chicken curry with Kolhapuri garam masala', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200', isAvailable: true },
        { _id: 'item_190', name: 'Pandhra Rassa', description: 'White coconut-based chicken curry from Kolhapur', price: 300, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_191', name: 'Tambda Rassa', description: 'Red spicy mutton curry from Kolhapur', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_192', name: 'Vada Pav', description: "Mumbai's favorite burger - spicy potato fritter in bun", price: 60, category: 'starter', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200', isAvailable: true },
        { _id: 'item_193', name: 'Pav Bhaji', description: 'Spiced mashed veggies with buttered bread rolls', price: 180, category: 'main', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200', isAvailable: true },
        { _id: 'item_194', name: 'Misal Pav', description: 'Spicy sprouted bean curry with crunchy toppings', price: 150, category: 'main', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200', isAvailable: true },
        { _id: 'item_195', name: 'Bhakri & Thecha', description: 'Millet flatbread with spicy green chutney', price: 120, category: 'main', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200', isAvailable: true },
        { _id: 'item_196', name: 'Puran Poli', description: 'Sweet flatbread stuffed with jaggery and gram flour', price: 150, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_197', name: 'Shrikhand with Puri', description: 'Sweetened yogurt with saffron and fried bread', price: 180, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_198', name: 'Kokum Sherbet', description: 'Refreshing purple kokum cooler', price: 60, category: 'beverage', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200', isAvailable: true },
        { _id: 'item_199', name: 'Gavran Chai', description: 'Rural style strong tea with ginger and cardamom', price: 40, category: 'beverage', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200', isAvailable: true },
        { _id: 'item_200', name: 'Sol Kadhi', description: 'Pink kokum and coconut milk digestive drink', price: 70, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 14: Paradise Biryani House - Hyderabad (Biryani/BBQ)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_14',
      name: 'Paradise Biryani House',
      description: 'Home of the legendary Hyderabadi Biryani. Slow-cooked dum biryani, tangy haleem, and authentic Telangana delicacies.',
      cuisine: ['Biryani', 'Hyderabadi', 'BBQ', 'South Indian'],
      address: { street: 'Banjara Hills, Road No 12', city: 'Hyderabad', state: 'TG', zip: '500034' },
      location: { type: 'Point', coordinates: [78.4670, 17.4170] },
      rating: 4.7,
      deliveryFee: 30,
      minOrder: 200,
      estimatedTime: '30-45 min',
      image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_201', name: 'Hyderabadi Chicken Biryani', description: 'Fragrant dum biryani with marinated chicken and saffron', price: 380, category: 'main', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200', isAvailable: true },
        { _id: 'item_202', name: 'Mutton Biryani', description: 'Tender mutton dum biryani with aromatic spices', price: 450, category: 'main', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200', isAvailable: true },
        { _id: 'item_203', name: 'Chicken 65', description: 'Iconic Hyderabadi deep-fried chicken with curry leaves', price: 280, category: 'starter', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200', isAvailable: true },
        { _id: 'item_204', name: 'Haleem', description: 'Slow-cooked wheat and meat porridge (seasonal)', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_205', name: 'Tandoori Chicken (Full)', description: 'Whole chicken marinated in tandoori spices', price: 480, category: 'main', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200', isAvailable: true },
        { _id: 'item_206', name: 'Chicken Tikka Kabab', description: 'Boneless chicken chunks grilled in tandoor', price: 300, category: 'starter', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200', isAvailable: true },
        { _id: 'item_207', name: 'Prawns Biryani', description: 'Dum biryani with fresh succulent prawns', price: 480, category: 'main', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200', isAvailable: true },
        { _id: 'item_208', name: 'Mirchi Ka Salan', description: 'Spicy green chili curry - perfect biryani companion', price: 150, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_209', name: 'Double Ka Meetha', description: 'Hyderabadi bread pudding with dry fruits', price: 180, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_210', name: 'Qubani Ka Meetha', description: 'Apricot pudding with cream and dry fruits', price: 200, category: 'dessert', image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=200', isAvailable: true },
        { _id: 'item_211', name: 'Irani Chai', description: "Hyderabad's famous creamy tea with biscuit", price: 60, category: 'beverage', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200', isAvailable: true },
        { _id: 'item_212', name: 'Lemon Mint Cooler', description: 'Refreshing lime and mint drink', price: 90, category: 'beverage', image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 15: Kolkata Sweet House - Kolkata (Bengali/Sweets)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_15',
      name: 'Kolkata Sweet House',
description: "Authentic Bengali cuisine and world-famous sweets. From macher jhol to rosogolla - a journey through Bengal's culinary heritage.",
      cuisine: ['Bengali', 'Seafood', 'Sweets', 'Indian'],
      address: { street: 'Park Street', city: 'Kolkata', state: 'WB', zip: '700016' },
      location: { type: 'Point', coordinates: [88.3630, 22.5480] },
      rating: 4.4,
      deliveryFee: 25,
      minOrder: 150,
      estimatedTime: '30-45 min',
      image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_213', name: 'Macher Jhol (Rohu)', description: 'Traditional Bengali fish curry with mustard and spices', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_214', name: 'Chicken Kosha', description: 'Bengali style thick chicken curry with potatoes', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200', isAvailable: true },
        { _id: 'item_215', name: 'Shorshe Ilish', description: "Hilsa fish in mustard gravy - Bengal's pride", price: 480, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_216', name: 'Luchi & Aloo Dum', description: 'Deep-fried puffed bread with spiced potato curry', price: 150, category: 'main', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200', isAvailable: true },
        { _id: 'item_217', name: 'Beguni', description: 'Crispy battered eggplant fritters', price: 100, category: 'starter', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=200', isAvailable: true },
        { _id: 'item_218', name: 'Chingri Malai Curry', description: 'Prawns in creamy coconut milk gravy', price: 420, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_219', name: 'Rosogolla (6 pcs)', description: 'Soft spongy cottage cheese balls in sugar syrup', price: 120, category: 'dessert', image: 'https://images.unsplash.com/photo-1666190050260-afc0f5fdc9e5?w=200', isAvailable: true },
        { _id: 'item_220', name: 'Sandesh (6 pcs)', description: 'Bengali sweetened cottage cheese confection', price: 150, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_221', name: 'Misti Doi', description: 'Bengali sweet yogurt in clay pot', price: 130, category: 'dessert', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
        { _id: 'item_222', name: 'Kolkata Biryani', description: 'Kolkata style biryani with potato and egg', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200', isAvailable: true },
        { _id: 'item_223', name: 'Daab Chingri', description: 'Prawns cooked inside a tender coconut', price: 480, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_224', name: 'Cha (Bengali Tea)', description: 'Traditional Bengali style milk tea with ginger', price: 40, category: 'beverage', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 16: Gujarat Dham - Ahmedabad (Gujarati/Thali)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_16',
      name: 'Gujarat Dham',
      description: 'Authentic Gujarati thali with unlimited servings of traditional dishes. Experience the rich flavors of Ahmedabad with our undhiyu, dhokla, and sweet farsan.',
      cuisine: ['Gujarati', 'Thali', 'Vegetarian', 'Street Food'],
      address: { street: 'CG Road, Navrangpura', city: 'Ahmedabad', state: 'GJ', zip: '380009' },
      location: { type: 'Point', coordinates: [72.5714, 23.0225] },
      rating: 4.5,
      deliveryFee: 25,
      minOrder: 150,
      estimatedTime: '25-40 min',
      image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_225', name: 'Gujarati Thali (Unlimited)', description: 'Complete thali with dal, kadhi, sabzi, roti, rice, salad, farsan and sweet', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=200', isAvailable: true },
        { _id: 'item_226', name: 'Khaman Dhokla', description: 'Soft steamed gram flour cakes with mustard and coconut', price: 120, category: 'starter', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200', isAvailable: true },
        { _id: 'item_227', name: 'Fafda Jalebi Combo', description: 'Crispy gram flour strips with sweet jalebi - iconic Ahmedabad combo', price: 150, category: 'main', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200', isAvailable: true },
        { _id: 'item_228', name: 'Undhiyu', description: 'Mixed winter vegetable curry with methi muthia, cooked upside down', price: 280, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_229', name: 'Khandvi', description: 'Soft rolled gram flour snack with coconut and coriander', price: 120, category: 'starter', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200', isAvailable: true },
        { _id: 'item_230', name: 'Patra', description: 'Steamed colacasia leaves rolled with gram flour paste', price: 110, category: 'starter', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200', isAvailable: true },
        { _id: 'item_231', name: 'Pulav with Gujarati Kadhi', description: 'Fragrant rice pulav with sweet and tangy yogurt curry', price: 220, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_232', name: 'Bhindi Masala', description: 'Stir-fried okra with gujarati spices and peanuts', price: 200, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_233', name: 'Sev Tameta', description: 'Tangy tomato curry topped with crispy sev', price: 180, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_234', name: 'Mohanthal', description: 'Gujarati gram flour fudge with cardamom and nuts', price: 150, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_235', name: 'Gulab Jamun (3 pcs)', description: 'Deep-fried milk dumplings in rose syrup', price: 100, category: 'dessert', image: 'https://images.unsplash.com/photo-1666190050260-afc0f5fdc9e5?w=200', isAvailable: true },
        { _id: 'item_236', name: 'Chaas (Buttermilk)', description: 'Spiced buttermilk with cumin and mint', price: 50, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
        { _id: 'item_237', name: 'Masala Chai', description: 'Spiced Indian tea with ginger and cardamom', price: 40, category: 'beverage', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 17: Chennai Spice - Chennai (Chettinad/South Indian)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_17',
      name: 'Chennai Spice',
      description: 'Fiery Chettinad cuisine and classic Tamil dishes. Our aromatic Chettinad chicken and seafood curries will transport you to the streets of Chennai.',
      cuisine: ['Chettinad', 'South Indian', 'Seafood', 'Non-Veg'],
      address: { street: 'T Nagar, Pondy Bazaar', city: 'Chennai', state: 'TN', zip: '600017' },
      location: { type: 'Point', coordinates: [80.2340, 13.0410] },
      rating: 4.6,
      deliveryFee: 30,
      minOrder: 180,
      estimatedTime: '30-45 min',
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_238', name: 'Chettinad Chicken', description: 'Fiery traditional chicken curry with freshly ground chettinad masala', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200', isAvailable: true },
        { _id: 'item_239', name: 'Chettinad Fish Fry', description: 'Crispy fried fish marinated with chettinad spices and rice flour', price: 280, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_240', name: 'Mutton Kola Urundai', description: 'Deep-fried mutton meatballs with chettinad spices', price: 300, category: 'starter', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200', isAvailable: true },
        { _id: 'item_241', name: 'Chicken 65 (Chennai Style)', description: 'Iconic deep-fried chicken with curry leaves and red chillies', price: 250, category: 'starter', image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200', isAvailable: true },
        { _id: 'item_242', name: 'Prawn Masala', description: 'Succulent prawns in rich coconut and tomato gravy', price: 380, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_243', name: 'Meen Kuzhambu', description: 'Traditional Tamil fish curry with tamarind and garlic', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_244', name: 'Chicken Biryani (Chettinad)', description: 'Fragrant biryani with chettinad spiced chicken and mint', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200', isAvailable: true },
        { _id: 'item_245', name: 'Egg Curry', description: 'Boiled eggs in spicy onion-tomato gravy', price: 180, category: 'main', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200', isAvailable: true },
        { _id: 'item_246', name: 'Rasam (Pepper)', description: 'Tangy pepper and tamarind soup - perfect digestive', price: 100, category: 'starter', image: 'https://images.unsplash.com/photo-1607301405390-d831c242f59f?w=200', isAvailable: true },
        { _id: 'item_247', name: 'Lemon Rice', description: 'Tangy rice tempered with peanuts and curry leaves', price: 150, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_248', name: 'Curd Rice', description: 'Cool yogurt rice tempered with mustard and pomegranate', price: 130, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_249', name: 'Elaneer Payasam', description: 'Tender coconut pudding with jaggery and cardamom', price: 160, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_250', name: 'Filter Coffee', description: 'Traditional South Indian metal filter coffee', price: 60, category: 'beverage', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=200', isAvailable: true },
        { _id: 'item_251', name: 'Sweet Lassi', description: 'Thick chilled yogurt drink', price: 100, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 18: Jaipur Treats - Jaipur (Rajasthani)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_18',
      name: 'Jaipur Treats',
      description: 'Royal Rajasthani cuisine fit for kings. From dal baati churma to gatte ki sabzi, experience the regal flavors of the Pink City.',
      cuisine: ['Rajasthani', 'Marwari', 'Vegetarian', 'Traditional'],
      address: { street: 'MI Road, Near Hawa Mahal', city: 'Jaipur', state: 'RJ', zip: '302001' },
      location: { type: 'Point', coordinates: [75.7873, 26.9124] },
      rating: 4.4,
      deliveryFee: 25,
      minOrder: 150,
      estimatedTime: '30-40 min',
      image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_252', name: 'Dal Baati Churma', description: 'Baked wheat balls with lentil curry and sweet crushed wheat', price: 280, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_253', name: 'Gatte Ki Sabzi', description: 'Gram flour dumplings in spicy yogurt gravy', price: 220, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_254', name: 'Laal Maas', description: 'Fiery Rajasthani mutton curry with red mathania chillies', price: 450, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_255', name: 'Ker Sangri', description: 'Traditional desert bean and berry vegetable', price: 200, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_256', name: 'Bajra Roti with Lehsuni Chutney', description: 'Pearl millet flatbread with garlic chutney', price: 160, category: 'main', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200', isAvailable: true },
        { _id: 'item_257', name: 'Pyaaz Kachori (4 pcs)', description: 'Deep-fried onion filled pastry - Jaipur specialty', price: 120, category: 'starter', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200', isAvailable: true },
        { _id: 'item_258', name: 'Mirchi Vada (4 pcs)', description: 'Batter-fried green chillies stuffed with spiced potato', price: 100, category: 'starter', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200', isAvailable: true },
        { _id: 'item_259', name: 'Mawa Kachori', description: 'Sweet kachori filled with mawa and dry fruits', price: 140, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_260', name: 'Ghewar', description: 'Traditional Rajasthani disc-shaped sweet soaked in sugar syrup', price: 200, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_261', name: 'Malpua', description: 'Deep-fried pancakes in sugar syrup with rabdi', price: 180, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_262', name: 'Kesar Lassi', description: 'Thick saffron-flavored yogurt drink', price: 130, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
        { _id: 'item_263', name: 'Chaach', description: 'Spiced buttermilk with roasted cumin', price: 60, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
        { _id: 'item_264', name: 'Jaljeera', description: 'Tangy cumin and mint cooler', price: 70, category: 'beverage', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200', isAvailable: true },
        { _id: 'item_265', name: 'Gatte Ka Pulao', description: 'Fragrant rice cooked with gram flour dumplings and spices', price: 240, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 19: Awadhi Kitchen - Lucknow (Mughlai/Awadhi)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_19',
      name: 'Awadhi Kitchen',
      description: 'The sublime cuisine of Lucknow - slow-cooked dum pukht, aromatic biryanis, and melt-in-mouth kebabs. A culinary journey through the City of Nawabs.',
      cuisine: ['Mughlai', 'Awadhi', 'Biryani', 'Kebabs'],
      address: { street: 'Hazratganj', city: 'Lucknow', state: 'UP', zip: '226001' },
      location: { type: 'Point', coordinates: [80.9462, 26.8467] },
      rating: 4.7,
      deliveryFee: 35,
      minOrder: 200,
      estimatedTime: '35-50 min',
      image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_266', name: 'Lucknowi Chicken Biryani', description: 'Fragrant dum pukht biryani with tender chicken and aromatic spices', price: 380, category: 'main', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200', isAvailable: true },
        { _id: 'item_267', name: 'Mutton Biryani (Awadhi)', description: 'Slow-cooked mutton biryani with saffron and kewra water', price: 450, category: 'main', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200', isAvailable: true },
        { _id: 'item_268', name: 'Galouti Kebab (6 pcs)', description: 'Melt-in-the-mouth minced mutton kebabs with royal spices', price: 380, category: 'starter', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200', isAvailable: true },
        { _id: 'item_269', name: 'Kakori Kebab (6 pcs)', description: 'Soft minced mutton kebabs on seekh with aromatic spices', price: 360, category: 'starter', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200', isAvailable: true },
        { _id: 'item_270', name: 'Mutton Nihari', description: 'Slow-cooked mutton stew with bone marrow - cooked overnight', price: 420, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_271', name: 'Chicken Changezi', description: 'Rich Mughlai chicken curry with whole spices and cream', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200', isAvailable: true },
        { _id: 'item_272', name: 'Dum Pukht Chicken', description: 'Slow-steamed chicken in sealed pot with aromatic spices', price: 400, category: 'main', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200', isAvailable: true },
        { _id: 'item_273', name: 'Shami Kebab (6 pcs)', description: 'Minced meat patties with chana dal and spices', price: 280, category: 'starter', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200', isAvailable: true },
        { _id: 'item_274', name: 'Mutton Korma', description: 'Rich and creamy mutton curry with cashew and saffron', price: 400, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_275', name: 'Roomali Roti', description: 'Paper thin hand-stretched bread', price: 30, category: 'main', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200', isAvailable: true },
        { _id: 'item_276', name: 'Sheermal', description: 'Saffron-flavored sweetened flatbread', price: 60, category: 'main', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200', isAvailable: true },
        { _id: 'item_277', name: 'Zarda', description: 'Sweet saffron rice with dry fruits and silver leaf', price: 180, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_278', name: 'Shahi Tukda', description: 'Fried bread in rabdi with saffron and dry fruits', price: 200, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_279', name: 'Kulhad Chai', description: 'Traditional Lucknowi spiced tea in clay pot', price: 40, category: 'beverage', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 20: The Fusion Point - Chandigarh (North Indian/Continental)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_20',
      name: 'The Fusion Point',
      description: 'Where traditional Indian flavors meet global cuisine. Our innovative fusion dishes and vibrant ambiance make every meal an experience to remember.',
      cuisine: ['North Indian', 'Continental', 'Fusion', 'Cafe'],
      address: { street: 'Sector 17, Plaza', city: 'Chandigarh', state: 'CH', zip: '160017' },
      location: { type: 'Point', coordinates: [76.7794, 30.7333] },
      rating: 4.3,
      deliveryFee: 20,
      minOrder: 200,
      estimatedTime: '25-35 min',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_280', name: 'Butter Chicken Pasta', description: 'Fusion pasta tossed in creamy butter chicken sauce', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=200', isAvailable: true },
        { _id: 'item_281', name: 'Tandoori Chicken Pizza', description: 'Wood-fired pizza with tandoori chicken, mozzarella and mint chutney', price: 420, category: 'main', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200', isAvailable: true },
        { _id: 'item_282', name: 'Chole Bhature Burger', description: 'Chickpea curry patty with bhature bun and chutney', price: 280, category: 'main', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=200', isAvailable: true },
        { _id: 'item_283', name: 'Palak Paneer Lasagna', description: 'Italian lasagna with Indian spinach and cottage cheese filling', price: 380, category: 'main', image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=200', isAvailable: true },
        { _id: 'item_284', name: 'Chicken Tikka Quesadilla', description: 'Flour tortilla with tandoori chicken, cheese and bell peppers', price: 320, category: 'starter', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=200', isAvailable: true },
        { _id: 'item_285', name: 'Samosa Spring Rolls', description: 'Crispy spring rolls with samosa filling and tamarind dip', price: 200, category: 'starter', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=200', isAvailable: true },
        { _id: 'item_286', name: 'Dal Makhani Risotto', description: 'Creamy arborio rice cooked like dal makhani', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200', isAvailable: true },
        { _id: 'item_287', name: 'Grilled Fish with Lemon Butter', description: 'Fresh water fish fillet with lemon butter sauce and herbs', price: 420, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_288', name: 'Classic Club Sandwich', description: 'Triple-decker sandwich with chicken, egg and veggies', price: 250, category: 'main', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=200', isAvailable: true },
        { _id: 'item_289', name: 'French Fries (Peri Peri)', description: 'Crispy fries tossed in peri peri seasoning', price: 150, category: 'starter', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=200', isAvailable: true },
        { _id: 'item_290', name: 'Chocolate Mousse', description: 'Rich Belgian chocolate mousse with cream', price: 220, category: 'dessert', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200', isAvailable: true },
        { _id: 'item_291', name: 'Sizzling Brownie', description: 'Warm chocolate brownie on sizzler plate with ice cream', price: 280, category: 'dessert', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200', isAvailable: true },
        { _id: 'item_292', name: 'Blueberry Cheesecake', description: 'New York style baked cheesecake with blueberry compote', price: 300, category: 'dessert', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=200', isAvailable: true },
        { _id: 'item_293', name: 'Cold Coffee', description: 'Blended iced coffee with whipped cream', price: 160, category: 'beverage', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    // =========================================================================
    // RESTAURANT 21: Kerala Cafe - Kochi (Kerala/Seafood)
    // =========================================================================
    this.restaurants.push({
      _id: 'rest_21',
      name: 'Kerala Cafe',
      description: "God's Own Cuisine! Authentic Kerala meals with coconut-infused curries, fresh seafood from the Arabian Sea, and traditional Malabari delicacies.",
      cuisine: ['Kerala', 'Seafood', 'Malabari', 'Healthy'],
      address: { street: 'Fort Kochi, Marine Drive', city: 'Kochi', state: 'KL', zip: '682001' },
      location: { type: 'Point', coordinates: [76.2673, 9.9312] },
      rating: 4.5,
      deliveryFee: 30,
      minOrder: 200,
      estimatedTime: '30-45 min',
      image: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=400',
      isOpen: true,
      menu: [
        { _id: 'item_294', name: 'Kerala Sadhya Meal', description: 'Traditional vegetarian feast served on banana leaf with 12+ items', price: 350, category: 'main', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200', isAvailable: true },
        { _id: 'item_295', name: 'Appam with Stew', description: 'Lacy rice pancakes with creamy vegetable or chicken stew', price: 250, category: 'main', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200', isAvailable: true },
        { _id: 'item_296', name: 'Kerala Fish Curry (Meen Curry)', description: 'Tangy fish curry with coconut and kodum puli, served with rice', price: 320, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_297', name: 'Malabar Parotta with Beef Fry', description: 'Flaky layered flatbread with spicy Kerala beef fry', price: 300, category: 'main', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=200', isAvailable: true },
        { _id: 'item_298', name: 'Karimeen Pollichathu', description: 'Pearl spot fish wrapped in banana leaf with spices and baked', price: 450, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_299', name: 'Prawns Moilee', description: 'Succulent prawns in mild coconut milk gravy', price: 380, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_300', name: 'Kappa (Tapioca) with Fish Curry', description: 'Steamed cassava with spicy fish curry - Kerala comfort food', price: 250, category: 'main', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_301', name: 'Puttu and Kadala Curry', description: 'Steamed rice cake cylinders with black chickpea curry', price: 200, category: 'main', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200', isAvailable: true },
        { _id: 'item_302', name: 'Kozhi (Chicken) Curry', description: 'Traditional Kerala chicken curry with coconut and spices', price: 300, category: 'main', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200', isAvailable: true },
        { _id: 'item_303', name: 'Kerala Prawn Fry', description: 'Crispy fried prawns with curry leaves and coconut', price: 320, category: 'starter', image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=200', isAvailable: true },
        { _id: 'item_304', name: 'Payasam (Palada)', description: 'Creamy rice and milk pudding with cardamom', price: 140, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_305', name: 'Banana Fritters (Ethakka Appam)', description: 'Sweet plantain fritters with coconut and jaggery', price: 100, category: 'dessert', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200', isAvailable: true },
        { _id: 'item_306', name: 'Tender Coconut Water', description: 'Chilled tender coconut water', price: 60, category: 'beverage', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200', isAvailable: true },
        { _id: 'item_307', name: 'Sambharam (Spiced Buttermilk)', description: 'Traditional Kerala spiced buttermilk with ginger and curry leaves', price: 50, category: 'beverage', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=200', isAvailable: true },
      ],
      owner: 'user_1',
      createdAt: new Date()
    });

    this.initialized = true;
    console.log('In-memory data store initialized with sample data');
    console.log(`  Users: ${this.users.length}, Restaurants: ${this.restaurants.length}, Orders: ${this.orders.length}`);
    console.log('  Login Credentials:');
    console.log('    Admin:    admin@foodapp.com / admin123');
    console.log('    User:     user@test.com / user123');
    console.log('    Delivery: ramesh@foodapp.com / delivery123');
  }

  // User operations
  async findUser(query) {
    return this.users.find(u => {
      for (const key of Object.keys(query)) {
        if (u[key] !== query[key]) return false;
      }
      return true;
    }) || null;
  }

  async findUsers(query = {}) {
    return this.users.filter(u => {
      for (const key of Object.keys(query)) {
        if (u[key] !== query[key]) return false;
      }
      return true;
    });
  }

  async createUser(userData) {
    const user = {
      _id: `user_${this.nextId.user++}`,
      ...userData,
      orders: [],
      createdAt: new Date()
    };
    this.users.push(user);
    return user;
  }

  async updateUser(id, updateData) {
    const index = this.users.findIndex(u => u._id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...updateData };
      return this.users[index];
    }
    return null;
  }

  // Restaurant operations
  async findRestaurant(query) {
    return this.restaurants.find(r => {
      for (const key of Object.keys(query)) {
        if (r[key] !== query[key]) return false;
      }
      return true;
    }) || null;
  }

  async findRestaurants(query = {}) {
    return this.restaurants.filter(r => {
      for (const key of Object.keys(query)) {
        if (r[key] !== query[key]) return false;
      }
      return true;
    });
  }

  // Order operations
  async createOrder(orderData) {
    const order = {
      _id: `order_${this.nextId.order++}`,
      ...orderData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.orders.push(order);
    return order;
  }

  async findOrder(query) {
    return this.orders.find(o => {
      for (const key of Object.keys(query)) {
        if (o[key] !== query[key]) return false;
      }
      return true;
    }) || null;
  }

  async findOrders(query = {}) {
    return this.orders.filter(o => {
      for (const key of Object.keys(query)) {
        if (o[key] !== query[key]) return false;
      }
      return true;
    });
  }

  async updateOrder(id, updateData) {
    const index = this.orders.findIndex(o => o._id === id);
    if (index !== -1) {
      this.orders[index] = { ...this.orders[index], ...updateData, updatedAt: new Date() };
      return this.orders[index];
    }
    return null;
  }

  async deleteOrders(query = {}) {
    const before = this.orders.length;
    this.orders = this.orders.filter(o => {
      for (const key of Object.keys(query)) {
        if (o[key] === query[key]) return false;
      }
      return true;
    });
    return before - this.orders.length;
  }

  async getAnalytics() {
    const totalOrders = this.orders.length;
    const completedOrders = this.orders.filter(o => o.status === 'delivered').length;
    const cancelledOrders = this.orders.filter(o => o.status === 'cancelled').length;
    const totalRevenue = this.orders
      .filter(o => o.status === 'delivered')
      .reduce((sum, o) => sum + (o.total || 0), 0);
    const activeRestaurants = this.restaurants.filter(r => r.isOpen).length;
    const totalUsers = this.users.length;
    const totalRestaurants = this.restaurants.length;
    const activeDeliveryPartners = this.users.filter(u => u.role === 'delivery' && u.isAvailable).length;

    // Orders by status
    const statusCounts = {};
    this.orders.forEach(o => {
      statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
    });
    const ordersByStatus = Object.keys(statusCounts).map(status => ({
      _id: status,
      count: statusCounts[status]
    }));

    // Daily revenue (last 7 days)
    const last7Days = Array.from({length: 7}, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    const dailyRevenue = last7Days.map(date => {
      const dayOrders = this.orders.filter(o => {
        const orderDate = new Date(o.createdAt).toISOString().split('T')[0];
        return orderDate === date;
      });
      return {
        _id: date,
        revenue: dayOrders.filter(o => o.status === 'delivered').reduce((sum, o) => sum + (o.total || 0), 0),
        count: dayOrders.length
      };
    });

    // Orders by date (last 7 days)
    const ordersByDate = last7Days.map(date => {
      const count = this.orders.filter(o => {
        const orderDate = new Date(o.createdAt).toISOString().split('T')[0];
        return orderDate === date;
      }).length;
      return { date, count };
    });

    return {
      totalOrders,
      completedOrders,
      cancelledOrders,
      totalRevenue,
      activeRestaurants,
      totalUsers,
      totalRestaurants,
      activeDeliveryPartners,
      ordersByStatus,
      dailyRevenue,
      ordersByDate
    };
  }
}

module.exports = new MemoryStore();
