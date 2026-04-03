import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

// Use the same connection path as the main app
const MONGODB_URI = `${process.env.MONGODB_URI}/FleetFlow`;

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String,
    image: String,
    refreshToken: String,
    createdAt: Date,
    updatedAt: Date
});

const User = mongoose.model("User", userSchema);

async function checkUser() {
    try {
        console.log("Connecting to MongoDB...");
        console.log("URI:", MONGODB_URI);
        
        await mongoose.connect(MONGODB_URI);
        console.log("✅ Connected to MongoDB\n");

        // Check for "joe don" user
        const joeUser = await User.findOne({ 
            name: { $regex: "joe", $options: "i" } 
        });

        if (joeUser) {
            console.log("✅ Found 'joe' user:");
            console.log("─".repeat(50));
            console.log(`Name: ${joeUser.name}`);
            console.log(`Email: ${joeUser.email}`);
            console.log(`Role: ${joeUser.role}`);
            console.log(`Created: ${joeUser.createdAt}`);
            console.log("─".repeat(50));
        } else {
            console.log("❌ No user with 'joe' in name found");
        }

        // Show all users
        console.log("\n📋 All users in database:");
        const allUsers = await User.find({}, { password: 0, refreshToken: 0 });
        
        if (allUsers.length === 0) {
            console.log("No users found in database");
        } else {
            allUsers.forEach((user, index) => {
                console.log(`\n${index + 1}. Name: ${user.name}`);
                console.log(`   Email: ${user.email}`);
                console.log(`   Role: ${user.role}`);
                console.log(`   Created: ${user.createdAt}`);
            });
        }

        console.log(`\n📊 Total users: ${allUsers.length}`);

    } catch (error) {
        console.error("❌ Error:", error.message);
    } finally {
        await mongoose.connection.close();
        console.log("\n✅ Connection closed");
        process.exit(0);
    }
}

checkUser();
