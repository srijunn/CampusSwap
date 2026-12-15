const Listing = require("../models/Listing");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

const seedListings = async () => {
  try {
    const count = await Listing.countDocuments();
    if (count >= 10) {
      console.log("✅ Seed listings already present in database, skipping seed");
      return;
    }

    let user = await User.findOne({ email: "random@gmail.com" });
    if (!user) {
      console.log("🌱 Creating random@gmail.com demo campus user...");
      const hashedPassword = await bcrypt.hash("abcde123", 10);
      user = await User.create({
        name: "Campus Student",
        email: "random@gmail.com",
        password: hashedPassword,
        college: "State University",
        phone: "9876543210",
        gradYear: "2025"
      });
    }

    await Listing.insertMany([
      {
        title: "Engineering Mathematics — Kreyszig 10th Ed.",
        category: "Textbook",
        semester: "3",
        description: "Excellent condition. All chapters intact. Minimal highlighting in first two chapters only.",
        condition: "Like New",
        price: 350,
        priceType: "fixed",
        contactName: "Verified Student",
        contactPhone: "9812345678",
        contactEmail: "student@campusswap.in",
        createdBy: user._id,
        status: "available"
      },
      {
        title: "Signals & Systems Handwritten Notes",
        category: "Notes",
        semester: "4",
        description: "Complete notes covering entire syllabus with diagrams and solved gate questions.",
        condition: "Good",
        price: 150,
        priceType: "negotiable",
        contactName: "Campus Peer",
        contactPhone: "9876543210",
        contactEmail: "peer@campusswap.in",
        createdBy: user._id,
        status: "available"
      },
      {
        title: "Dell Latitude 14 — i5 / 8GB RAM / 256GB SSD",
        category: "Electronics",
        semester: "",
        description: "2 years old. Perfect working condition for coding & assignments. Charger included.",
        condition: "Good",
        price: 22000,
        priceType: "fixed",
        contactName: "Senior Student",
        contactPhone: "9988776655",
        contactEmail: "senior@campusswap.in",
        createdBy: user._id,
        status: "available"
      },
      {
        title: "Casio FX-991EX Scientific Calculator",
        category: "Electronics",
        semester: "",
        description: "Used for 2 semesters. All matrix and equation functions working perfectly.",
        condition: "Like New",
        price: 850,
        priceType: "negotiable",
        contactName: "Student Seller",
        contactPhone: "9001234567",
        contactEmail: "seller@campusswap.in",
        createdBy: user._id,
        status: "available"
      },
      {
        title: "Furnished Single Room near North Gate (AC & WiFi)",
        category: "Housing",
        semester: "",
        description: "1.5 km from main campus. Separate bathroom, study table, and high-speed Wi-Fi.",
        condition: "Like New",
        price: 6500,
        priceType: "negotiable",
        contactName: "Campus Resident",
        contactPhone: "9123456780",
        contactEmail: "resident@campusswap.in",
        createdBy: user._id,
        status: "available"
      },
      {
        title: "Data Structures & Algorithms 1:1 Tutoring Sessions",
        category: "Tutoring",
        semester: "2",
        description: "Final-year CSE student with 9.2 CGPA. Covers arrays, trees, graphs, and DP.",
        condition: "Like New",
        price: 250,
        priceType: "fixed",
        contactName: "Peer Tutor",
        contactPhone: "9345678901",
        contactEmail: "tutor@campusswap.in",
        createdBy: user._id,
        status: "available"
      },
      {
        title: "Operating System Concepts — Silberschatz 9th Ed.",
        category: "Textbook",
        semester: "4",
        description: "Standard dinosaur book. Great for OS concepts, process synchronization, and memory management.",
        condition: "Good",
        price: 400,
        priceType: "negotiable",
        contactName: "Verified Peer",
        contactPhone: "9456789012",
        contactEmail: "os_peer@campusswap.in",
        createdBy: user._id,
        status: "available"
      },
      {
        title: "Kindle Paperwhite (10th Gen, 8GB Wi-Fi)",
        category: "Electronics",
        semester: "",
        description: "Waterproof Kindle with backlight. Great condition, battery lasts 3 weeks on a single charge.",
        condition: "Like New",
        price: 4500,
        priceType: "fixed",
        contactName: "Campus Student",
        contactPhone: "9567890123",
        contactEmail: "reader@campusswap.in",
        createdBy: user._id,
        status: "available"
      },
      {
        title: "DBMS & SQL Query Formula Handbook",
        category: "Notes",
        semester: "3",
        description: "Compact 40-page handwritten handbook with ER diagrams, SQL syntax, and indexing tips.",
        condition: "Good",
        price: 120,
        priceType: "fixed",
        contactName: "Tech Peer",
        contactPhone: "9678901234",
        contactEmail: "dbms@campusswap.in",
        createdBy: user._id,
        status: "available"
      },
      {
        title: "Logitech Wireless Ergonomic Mouse",
        category: "Electronics",
        semester: "",
        description: "Silent click mouse, multi-device bluetooth. Barely used, battery included.",
        condition: "Like New",
        price: 1200,
        priceType: "negotiable",
        contactName: "Gadget Peer",
        contactPhone: "9789012345",
        contactEmail: "tech@campusswap.in",
        createdBy: user._id,
        status: "available"
      }
    ]);

    console.log("✅ 10 realistic campus dummy listings seeded successfully!");
  } catch (err) {
    console.error("❌ Error seeding listings:", err.message);
  }
};

module.exports = seedListings;