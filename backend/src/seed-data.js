const bcrypt = require('bcryptjs');
const User = require('./models/User');
const PolicyProduct = require('./models/PolicyProduct');

module.exports = async function seedDatabase() {
  try {
    const adminEmail = 'admin@example.com';
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (!existingAdmin) {
      console.log('🌱 Seeding default users...');
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash('password123', salt);

      await User.create([
        {
          name: 'System Admin',
          email: adminEmail,
          passwordHash,
          role: 'admin'
        },
        {
          name: 'Insurance Agent',
          email: 'agent@example.com',
          passwordHash,
          role: 'agent'
        },
        {
          name: 'Test Customer',
          email: 'customer@example.com',
          passwordHash,
          role: 'customer'
        }
      ]);
      console.log('✅ Default users seeded:');
      console.log('   - Admin: admin@example.com / password123');
      console.log('   - Agent: agent@example.com / password123');
      console.log('   - Customer: customer@example.com / password123');
    }

    const existingProducts = await PolicyProduct.countDocuments();
    if (existingProducts === 0) {
      console.log('🌱 Seeding sample policy products...');
      await PolicyProduct.create([
        {
          code: 'HLT-001',
          title: 'Premium Health Guard',
          description: 'Comprehensive health coverage including hospital stay, surgery, and outpatient care.',
          premium: 1500,
          termMonths: 12,
          status: 'ACTIVE'
        },
        {
          code: 'LIFE-002',
          title: 'Secure Life Shield',
          description: 'Term life insurance providing financial security for your family.',
          premium: 2500,
          termMonths: 120,
          status: 'ACTIVE'
        },
        {
          code: 'AUTO-003',
          title: 'Full Drive Care',
          description: 'Car insurance covering accidental damage, theft, and third-party liability.',
          premium: 800,
          termMonths: 12,
          status: 'ACTIVE'
        },
        {
          code: 'HOME-004',
          title: 'Safe Haven Protection',
          description: 'Protect your home against fire, natural disasters, and burglary.',
          premium: 1200,
          termMonths: 12,
          status: 'ACTIVE'
        }
      ]);
      console.log('✅ Sample policy products seeded');
    }
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
  }
};
