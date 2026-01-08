import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiUser, FiClock } from 'react-icons/fi';
import { FaWallet, FaStore, FaMoneyBillWave, FaExchangeAlt, FaChartLine, FaLock, FaUserCog, FaCoins } from 'react-icons/fa';
import { SiEthereum } from 'react-icons/si';

function Home() {
  const [openSections, setOpenSections] = useState({});

  const featuredProperties = [
    {
      id: 1,
      title: 'Luxury Downtown Apartment',
      price: {
        usd: 850000,
        eth: 425,
      },
      location: 'Miami, FL',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      roi: '7.2% Annual',
      metrics: {
        totalInvestors: 142,
        funded: '89%',
        minInvestment: '$10',
      },
      status: 'Active Investment'
    },
    {
      id: 2,
      title: 'Modern Tech District Complex',
      price: {
        usd: 1200000,
        eth: 600,
      },
      location: 'Austin, TX',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
      roi: '6.8% Annual',
      metrics: {
        totalInvestors: 203,
        funded: '95%',
        minInvestment: '$10',
      },
      status: 'Almost Funded'
    },
    {
      id: 3,
      title: 'Waterfront Commercial Space',
      price: {
        usd: 2100000,
        eth: 1050,
      },
      location: 'Seattle, WA',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      roi: '7.5% Annual',
      metrics: {
        totalInvestors: 89,
        funded: '45%',
        minInvestment: '$10',
      },
      status: 'New Listing'
    }
  ];

  const advantages = [
    {
      icon: FaChartLine,
      title: 'Profitability',
      description: 'Target average annual returns of 7% through strategic property investments.'
    },
    {
      icon: FaExchangeAlt,
      title: 'Liquidity',
      description: 'Trade property NFTs anytime on our marketplace for instant liquidity.'
    },
    {
      icon: FaLock,
      title: 'No Hidden Fees',
      description: 'Transparent pricing with no entry or exit fees. What you see is what you get.'
    },
    {
      icon: FaUserCog,
      title: 'Pro Management',
      description: 'We handle all property maintenance and tenant relations for you.'
    }
  ];

  const investmentSteps = [
    {
      icon: FaWallet,
      title: 'Connect Wallet',
      description: 'Link your crypto wallet to start your investment journey.'
    },
    {
      icon: FaStore,
      title: 'Select Property',
      description: 'Browse our curated marketplace of high-yield properties.'
    },
    {
      icon: FaMoneyBillWave,
      title: 'Invest & Earn',
      description: 'Buy fractional shares and start earning passive income.'
    }
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            alt="Modern Architecture" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/95 via-gray-900/80 to-primary-900/40 dark:from-black/90 dark:via-gray-900/80 dark:to-primary-900/60" />
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute -top-1/2 -right-1/2 w-full h-full bg-primary-500/10 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-secondary-500/10 rounded-full blur-3xl"
          />
        </div>

        {/* Content */}
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 text-center lg:text-left"
            >
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse" />
                <span className="text-sm font-medium">The Future of Real Estate</span>
              </motion.div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                Invest in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-blue-300">GoldenCity</span>
                <br />Real Estate
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Start building your real estate portfolio with as little as $50. 
                Ownership is tokenized, liquid, and accessible to everyone.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/properties" className="btn-primary-lg group">
                  Start Investing
                  <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/about" className="btn-secondary-lg backdrop-blur-sm">
                  Learn More
                </Link>
              </div>

              <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 text-white/80">
                <div>
                  <div className="text-3xl font-bold text-white">15k+</div>
                  <div className="text-sm">Active Investors</div>
                </div>
                <div className="w-px h-12 bg-white/20" />
                <div>
                  <div className="text-3xl font-bold text-white">$25M+</div>
                  <div className="text-sm">Assets Managed</div>
                </div>
                <div className="w-px h-12 bg-white/20" />
                <div>
                  <div className="text-3xl font-bold text-white">8.2%</div>
                  <div className="text-sm">Avg. APY</div>
                </div>
              </div>
            </motion.div>

            {/* Hero Card/Visual */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2 w-full max-w-lg lg:max-w-none"
            >
              <div className="relative bg-white/10 dark:bg-gray-800/20 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-white font-semibold text-lg">Portfolio Growth</h3>
                    <p className="text-gray-300 text-sm">Last 30 Days</p>
                  </div>
                  <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium">
                    +12.5%
                  </div>
                </div>
                 {/* Decorative Graph Elements */}
                <div className="h-48 flex items-end justify-between gap-2 mb-6 px-2">
                  {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-sm"
                    />
                  ))}
                </div>
                
                <div className="space-y-4">
                   <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                           <SiEthereum />
                        </div>
                        <div>
                           <div className="text-white font-medium">Rental Income distributed</div>
                           <div className="text-gray-400 text-xs">Today, 2:30 PM</div>
                        </div>
                      </div>
                      <div className="text-green-400 font-medium">+0.45 ETH</div>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Properties Preview */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800/50 transition-colors duration-300">
        <div className="container mx-auto px-4 text-center mb-12">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Featured Opportunities</h2>
             <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Explore our hand-picked high-yield investment opportunities available now.</p>
          </motion.div>
        </div>

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, idx) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 block"
              >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={property.image} 
                      alt={property.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide text-primary-600 dark:text-primary-400">
                      {property.status}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                       <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg">
                          <p className="text-white font-bold">{property.roi}</p>
                          <p className="text-gray-300 text-xs">Target Return</p>
                       </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-2">
                       <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-1">{property.title}</h3>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{property.location}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                       <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Token Price</p>
                          <p className="font-semibold text-primary-600 dark:text-primary-400">{property.metrics.minInvestment}</p>
                       </div>
                       <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Investors</p>
                          <p className="font-semibold text-gray-900 dark:text-white">{property.metrics.totalInvestors}</p>
                       </div>
                    </div>

                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2 mb-2">
                       <div 
                         className="bg-primary-600 h-2 rounded-full transition-all duration-1000"
                         style={{ width: property.metrics.funded }}
                       ></div>
                    </div>
                    <div className="flex justify-between text-xs mb-6">
                       <span className="text-gray-500 dark:text-gray-400">{property.metrics.funded} Funded</span>
                       <span className="text-primary-600 dark:text-primary-400 font-medium">Closing Soon</span>
                    </div>

                    <Link to={`/properties/${property.id}`} className="block w-full text-center btn-primary py-3 rounded-xl">
                       View Details
                    </Link>
                  </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/properties" className="inline-flex items-center text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 transition-colors">
               View All Properties <FiArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white dark:bg-gray-900 overflow-hidden">
         <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Start your journey in 3 steps</h2>
               <p className="text-gray-600 dark:text-gray-400">We've simplified real estate investing so you can focus on building your wealth.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative">
               <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 dark:bg-gray-800 hidden md:block -z-10 transform -translate-y-1/2"></div>
               
               {investmentSteps.map((step, idx) => (
                  <motion.div
                     key={idx}
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: idx * 0.2 }}
                     className="bg-white dark:bg-gray-900 p-6 text-center"
                  >
                     <div className="w-20 h-20 mx-auto bg-primary-50 dark:bg-primary-900/20 rounded-2xl flex items-center justify-center text-primary-600 dark:text-primary-400 mb-6 shadow-sm border border-primary-100 dark:border-primary-800">
                        <step.icon size={32} />
                     </div>
                     <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{step.title}</h3>
                     <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                        {step.description}
                     </p>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* Advantages Section */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
         <div className="absolute inset-0 opacity-10">
            <div className="absolute right-0 top-0 w-96 h-96 bg-primary-500 rounded-full blur-[100px]" />
            <div className="absolute left-0 bottom-0 w-96 h-96 bg-purple-500 rounded-full blur-[100px]" />
         </div>

         <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">Why choose GoldenCity?</h2>
                  <p className="text-gray-400 mb-10 text-lg">
                     We combine traditional real estate security with blockchain efficiency to deliver a superior investment experience.
                  </p>
                  
                  <div className="grid sm:grid-cols-2 gap-6">
                     {advantages.map((adv, idx) => (
                        <motion.div 
                           key={idx}
                           whileHover={{ y: -5 }}
                           className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10"
                        >
                           <adv.icon className="text-primary-400 text-2xl mb-4" />
                           <h4 className="text-lg font-bold mb-2">{adv.title}</h4>
                           <p className="text-sm text-gray-400">{adv.description}</p>
                        </motion.div>
                     ))}
                  </div>
               </div>
               
               <motion.div 
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl"
               >
                  <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80" alt="Analytics Dashboard" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                  
                  <div className="absolute bottom-0 left-0 w-full p-8">
                     <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                        <div className="flex items-center gap-4 mb-4">
                           <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                              <FaCoins size={20} />
                           </div>
                           <div>
                              <div className="text-sm text-gray-300">Total Dividends Paid</div>
                              <div className="text-2xl font-bold text-white">$4,250,920</div>
                           </div>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-1.5">
                           <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: '75%' }}
                              className="bg-green-400 h-1.5 rounded-full" 
                           />
                        </div>
                     </div>
                  </div>
               </motion.div>
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
         <div className="container mx-auto px-4">
            <div className="bg-primary-600 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
                  <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl" />
                  <div className="absolute bottom-10 right-10 w-48 h-48 bg-purple-400 rounded-full blur-3xl" />
               </div>
               
               <div className="relative z-10 max-w-2xl mx-auto">
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to start growing your wealth?</h2>
                  <p className="text-primary-100 text-lg mb-8">Join thousands of investors who are already building their passive income streams with GoldenCity.</p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                     <button className="px-8 py-4 bg-white text-primary-600 font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                        Create Free Account
                     </button>
                     <button className="px-8 py-4 bg-primary-700 text-white font-bold rounded-xl border border-primary-500 hover:bg-primary-800 transition-all">
                        Browse Properties
                     </button>
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}

export default Home;