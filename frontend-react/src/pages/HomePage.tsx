import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

const cardBtnStyle = { marginTop: '1rem', padding: '0.5rem 1rem', fontSize: '0.9rem' };

export default function HomePage() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="page">
      <nav className="nav">
        <div className="container nav-inner">
          <h1 className="brand">
            <i className="fas fa-shield-alt brand-icon"></i>
            SecureGuard Insurance
          </h1>
          <div className="nav-actions">
            {isAuthenticated && user ? (
              <>
                <span className="welcome">
                  <i className="fas fa-user-circle"></i>
                  Welcome, {user.name}
                </span>
                <Link to="/dashboard" className="btn btn-primary">
                  <i className="fas fa-tachometer-alt"></i>
                  Dashboard
                </Link>
                <Link to="/showcase/interop" className="btn btn-outline">
                  <i className="fas fa-plug"></i>
                  Interop Demo
                </Link>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline">
                  <i className="fas fa-sign-in-alt"></i>
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-primary">
                  <i className="fas fa-user-plus"></i>
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="container">
        <header className="section-header">
          <h2>
            <i className="fas fa-shield-alt"></i>
            Your Trusted Insurance Partner
          </h2>
          <p>
            Join over <strong>50,000+ satisfied customers</strong> who trust SecureGuard Insurance for
            comprehensive coverage, fast claims processing, and exceptional customer service. Experience
            the future of insurance management.
          </p>
        </header>

        <div className="stats-grid">
          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper customers">
                <i className="fas fa-users stat-icon"></i>
              </div>
              <div className="stat-label">Happy Customers</div>
              <div className="stat-value">50,000+</div>
              <p className="stat-desc">Trusted by customers worldwide</p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper approval">
                <i className="fas fa-check-circle stat-icon"></i>
              </div>
              <div className="stat-label">Claims Approval</div>
              <div className="stat-value">99.8%</div>
              <p className="stat-desc">Industry-leading approval rate</p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper support">
                <i className="fas fa-headset stat-icon"></i>
              </div>
              <div className="stat-label">Customer Support</div>
              <div className="stat-value">24/7</div>
              <p className="stat-desc">Always here when you need us</p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper experience">
                <i className="fas fa-award stat-icon"></i>
              </div>
              <div className="stat-label">Years of Excellence</div>
              <div className="stat-value">25+</div>
              <p className="stat-desc">Industry-leading insurance solutions</p>
            </div>
          </div>
        </div>

        <div className="card quick-actions">
          <div className="qa-inner">
            <h3>
              <i className="fas fa-bolt"></i>
              Get Started Today
            </h3>
            <p>
              Choose your path and experience the future of insurance management with our comprehensive
              platform.
            </p>
            <div className="qa-grid">
              <Link to="/register" className="action-card">
                <div className="action-icon-wrapper register">
                  <i className="fas fa-user-plus action-icon"></i>
                </div>
                <h4>Get Your Quote</h4>
                <p>Get a personalized insurance quote in minutes and start protecting what matters most.</p>
              </Link>

              <Link to="/policies" className="action-card">
                <div className="action-icon-wrapper browse">
                  <i className="fas fa-search action-icon"></i>
                </div>
                <h4>Browse Policies</h4>
                <p>Explore our comprehensive range of insurance policies tailored to your needs.</p>
              </Link>

              <Link to="/login" className="action-card">
                <div className="action-icon-wrapper login">
                  <i className="fas fa-sign-in-alt action-icon"></i>
                </div>
                <h4>Sign In</h4>
                <p>Access your dashboard and manage your policies, claims, and payments seamlessly.</p>
              </Link>

              <Link to="/claims" className="action-card">
                <div className="action-icon-wrapper claims">
                  <i className="fas fa-clipboard-check action-icon"></i>
                </div>
                <h4>Submit Claim</h4>
                <p>File a new claim quickly and track its progress with our advanced claim management system.</p>
              </Link>
            </div>
          </div>
        </div>

        <header className="section-header">
          <h2>
            <i className="fas fa-award"></i>
            Why Choose SecureGuard Insurance?
          </h2>
          <p>
            With over 25 years of experience and industry-leading expertise, we provide unmatched insurance
            solutions.
          </p>
        </header>

        <div className="stats-grid">
          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper leader">
                <i className="fas fa-medal stat-icon"></i>
              </div>
              <div className="stat-label">Industry Leader</div>
              <div className="stat-value">25+ Years</div>
              <p className="stat-desc">Proven excellence with A+ rating from major credit agencies</p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper customers">
                <i className="fas fa-users stat-icon"></i>
              </div>
              <div className="stat-label">Satisfied Customers</div>
              <div className="stat-value">50,000+</div>
              <p className="stat-desc">Join thousands who trust us with their insurance needs</p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper support">
                <i className="fas fa-headset stat-icon"></i>
              </div>
              <div className="stat-label">Customer Support</div>
              <div className="stat-value">24/7</div>
              <p className="stat-desc">Round-the-clock support with dedicated agents</p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper approval">
                <i className="fas fa-check-circle stat-icon"></i>
              </div>
              <div className="stat-label">Claims Approval</div>
              <div className="stat-value">99.8%</div>
              <p className="stat-desc">Industry-leading approval rate with fast processing</p>
            </div>
          </div>
        </div>

        <header className="section-header">
          <h2>
            <i className="fas fa-star"></i>
            Featured Insurance Policies
          </h2>
          <p>Discover our most popular insurance products designed to protect what matters most to you.</p>
        </header>

        <div className="stats-grid">
          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper auto">
                <i className="fas fa-car stat-icon"></i>
              </div>
              <div className="stat-label">Auto Insurance</div>
              <div className="stat-value">$89/mo</div>
              <p className="stat-desc">
                Comprehensive coverage with collision, liability, and roadside assistance
              </p>
              <Link to="/policies" className="btn btn-primary" style={cardBtnStyle}>
                <i className="fas fa-arrow-right"></i>
                Get Quote
              </Link>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper home">
                <i className="fas fa-home stat-icon"></i>
              </div>
              <div className="stat-label">Home Insurance</div>
              <div className="stat-value">$45/mo</div>
              <p className="stat-desc">
                Protect your home with property protection and personal liability coverage
              </p>
              <Link to="/policies" className="btn btn-outline" style={cardBtnStyle}>
                <i className="fas fa-arrow-right"></i>
                Learn More
              </Link>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper health">
                <i className="fas fa-heartbeat stat-icon"></i>
              </div>
              <div className="stat-label">Health Insurance</div>
              <div className="stat-value">$120/mo</div>
              <p className="stat-desc">
                Comprehensive health coverage with access to top healthcare providers
              </p>
              <Link to="/policies" className="btn btn-outline" style={cardBtnStyle}>
                <i className="fas fa-arrow-right"></i>
                Learn More
              </Link>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper life">
                <i className="fas fa-shield-alt stat-icon"></i>
              </div>
              <div className="stat-label">Life Insurance</div>
              <div className="stat-value">$25/mo</div>
              <p className="stat-desc">
                Secure your family&apos;s future with comprehensive life insurance coverage
              </p>
              <Link to="/policies" className="btn btn-outline" style={cardBtnStyle}>
                <i className="fas fa-arrow-right"></i>
                Learn More
              </Link>
            </div>
          </div>
        </div>

        <header className="section-header">
          <h2>
            <i className="fas fa-shield-virus"></i>
            Additional Coverage Options
          </h2>
          <p>
            Explore our full range of insurance products designed to protect every aspect of your life and
            business.
          </p>
        </header>

        <div className="stats-grid">
          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper business">
                <i className="fas fa-briefcase stat-icon"></i>
              </div>
              <div className="stat-label">Business Insurance</div>
              <div className="stat-value">$75/mo</div>
              <p className="stat-desc">
                Protect your business with general liability, property coverage, and professional liability
              </p>
              <Link to="/policies" className="btn btn-outline" style={cardBtnStyle}>
                <i className="fas fa-arrow-right"></i>
                Explore Coverage
              </Link>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper travel">
                <i className="fas fa-plane stat-icon"></i>
              </div>
              <div className="stat-label">Travel Insurance</div>
              <div className="stat-value">$25/trip</div>
              <p className="stat-desc">
                Protect your trips with medical emergency, trip cancellation, and baggage protection
              </p>
              <Link to="/policies" className="btn btn-outline" style={cardBtnStyle}>
                <i className="fas fa-arrow-right"></i>
                Explore Coverage
              </Link>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper pet">
                <i className="fas fa-paw stat-icon"></i>
              </div>
              <div className="stat-label">Pet Insurance</div>
              <div className="stat-value">$35/mo</div>
              <p className="stat-desc">
                Keep your furry friends healthy with comprehensive pet insurance coverage
              </p>
              <Link to="/policies" className="btn btn-outline" style={cardBtnStyle}>
                <i className="fas fa-arrow-right"></i>
                Explore Coverage
              </Link>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper disability">
                <i className="fas fa-wheelchair stat-icon"></i>
              </div>
              <div className="stat-label">Disability Insurance</div>
              <div className="stat-value">$55/mo</div>
              <p className="stat-desc">
                Protect your income with comprehensive disability insurance coverage
              </p>
              <Link to="/policies" className="btn btn-outline" style={cardBtnStyle}>
                <i className="fas fa-arrow-right"></i>
                Explore Coverage
              </Link>
            </div>
          </div>
        </div>

        <header className="section-header">
          <h2>
            <i className="fas fa-play-circle"></i>
            How It Works
          </h2>
          <p>Getting the right insurance coverage is simple with our streamlined process.</p>
        </header>

        <div className="stats-grid">
          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper step1">
                <i className="fas fa-search stat-icon"></i>
              </div>
              <div className="stat-label">Step 1</div>
              <div className="stat-value">Compare & Choose</div>
              <p className="stat-desc">
                Browse our comprehensive range of insurance policies and compare coverage options
              </p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper step2">
                <i className="fas fa-calculator stat-icon"></i>
              </div>
              <div className="stat-label">Step 2</div>
              <div className="stat-value">Get Your Quote</div>
              <p className="stat-desc">
                Get an instant, personalized quote in minutes with our advanced algorithms
              </p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper step3">
                <i className="fas fa-file-signature stat-icon"></i>
              </div>
              <div className="stat-label">Step 3</div>
              <div className="stat-value">Sign Up & Pay</div>
              <p className="stat-desc">
                Complete your application online and make your first payment securely
              </p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper step4">
                <i className="fas fa-shield-check stat-icon"></i>
              </div>
              <div className="stat-label">Step 4</div>
              <div className="stat-value">Stay Protected</div>
              <p className="stat-desc">
                Manage your policies, submit claims, and track payments from your dashboard
              </p>
            </div>
          </div>
        </div>

        <header className="section-header">
          <h2>
            <i className="fas fa-cogs"></i>
            Advanced Insurance Management Platform
          </h2>
          <p>Our cutting-edge platform provides everything you need for seamless insurance management.</p>
        </header>

        <div className="stats-grid">
          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper mobile">
                <i className="fas fa-mobile-alt stat-icon"></i>
              </div>
              <div className="stat-label">Mobile-First Design</div>
              <div className="stat-value">Anywhere Access</div>
              <p className="stat-desc">
                Access your insurance information anywhere, anytime with our responsive mobile platform
              </p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper instant">
                <i className="fas fa-bolt stat-icon"></i>
              </div>
              <div className="stat-label">Instant Claims Processing</div>
              <div className="stat-value">AI-Powered</div>
              <p className="stat-desc">
                Submit claims in minutes and get real-time updates with our AI-powered system
              </p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper security">
                <i className="fas fa-lock stat-icon"></i>
              </div>
              <div className="stat-label">Bank-Level Security</div>
              <div className="stat-value">Enterprise Grade</div>
              <p className="stat-desc">
                Your data is protected with enterprise-grade encryption and security protocols
              </p>
            </div>
          </div>

          <div className="card stat card-glow">
            <div className="stat-content">
              <div className="stat-icon-wrapper analytics">
                <i className="fas fa-chart-line stat-icon"></i>
              </div>
              <div className="stat-label">Smart Analytics</div>
              <div className="stat-value">Insights & Reports</div>
              <p className="stat-desc">
                Get insights into your coverage with detailed analytics and personalized recommendations
              </p>
            </div>
          </div>
        </div>

        <div className="card quick-actions">
          <div className="qa-inner">
            <h3>
              <i className="fas fa-rocket"></i>
              Ready to Get Started?
            </h3>
            <p>
              Join thousands of satisfied customers and experience the future of insurance management. Get
              your personalized quote today!
            </p>
            <div className="qa-grid">
              <Link to="/register" className="action-card">
                <div className="action-icon-wrapper register">
                  <i className="fas fa-user-plus action-icon"></i>
                </div>
                <h4>Get Your Free Quote</h4>
                <p>Get a personalized insurance quote in minutes and start protecting what matters most.</p>
              </Link>

              <Link to="/login" className="action-card">
                <div className="action-icon-wrapper login">
                  <i className="fas fa-sign-in-alt action-icon"></i>
                </div>
                <h4>Sign In to Dashboard</h4>
                <p>Access your dashboard and manage your policies, claims, and payments seamlessly.</p>
              </Link>

              <Link to="/policies" className="action-card">
                <div className="action-icon-wrapper browse">
                  <i className="fas fa-search action-icon"></i>
                </div>
                <h4>Browse All Policies</h4>
                <p>Explore our comprehensive range of insurance policies tailored to your needs.</p>
              </Link>

              <Link to="/claims" className="action-card">
                <div className="action-icon-wrapper claims">
                  <i className="fas fa-clipboard-check action-icon"></i>
                </div>
                <h4>Submit a Claim</h4>
                <p>File a new claim quickly and track its progress with our advanced claim management system.</p>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
