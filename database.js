// LocalStorage Database System
// This works without a server - data is stored in the browser's localStorage

class LocalDatabase {
    constructor() {
        this.storageKey = 'users_database';
        this.init();
    }

    init() {
        // Initialize database if it doesn't exist
        if (!localStorage.getItem(this.storageKey)) {
            localStorage.setItem(this.storageKey, JSON.stringify([]));
        }
    }

    // Get all users
    getAllUsers() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    // Save all users
    saveAllUsers(users) {
        localStorage.setItem(this.storageKey, JSON.stringify(users));
    }

    // Find user by username
    findUserByUsername(username) {
        const users = this.getAllUsers();
        return users.find(user => user.username === username);
    }

    // Find user by email
    findUserByEmail(email) {
        const users = this.getAllUsers();
        return users.find(user => user.email === email);
    }

    // Simple password hashing (for demo - in production use proper hashing)
    hashPassword(password) {
        // Simple hash function (for demo purposes)
        // In production, you should use a proper hashing library
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return hash.toString();
    }

    // Register a new user
    register(fullName, email, username, password) {
        // Check if username already exists
        if (this.findUserByUsername(username)) {
            return {
                success: false,
                message: 'Username already exists'
            };
        }

        // Check if email already exists
        if (this.findUserByEmail(email)) {
            return {
                success: false,
                message: 'Email already exists'
            };
        }

        // Create new user
        const users = this.getAllUsers();
        const newUser = {
            id: Date.now(), // Simple ID generation
            fullName: fullName,
            email: email,
            username: username,
            password: this.hashPassword(password), // Hash password
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        this.saveAllUsers(users);

        return {
            success: true,
            message: 'Account created successfully',
            userId: newUser.id
        };
    }

    // Login user
    login(username, password) {
        const user = this.findUserByUsername(username);

        if (!user) {
            return {
                success: false,
                message: 'Invalid username or password'
            };
        }

        // Check password
        const hashedPassword = this.hashPassword(password);
        if (user.password !== hashedPassword) {
            return {
                success: false,
                message: 'Invalid username or password'
            };
        }

        // Return user data (without password)
        return {
            success: true,
            message: 'Login successful',
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                username: user.username
            }
        };
    }

    // Get all users (for admin/testing)
    getAllUsersData() {
        const users = this.getAllUsers();
        return users.map(user => ({
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            username: user.username,
            createdAt: user.createdAt
        }));
    }
}

// Create global database instance
const db = new LocalDatabase();

