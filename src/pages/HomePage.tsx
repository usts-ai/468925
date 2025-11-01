import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  const liveMatches = [
    {
      id: 1,
      game: 'Fortnite',
      team1: 'Team Falcon',
      team2: 'Team Phoenix',
      logo1: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=100&h=100&fit=crop',
      logo2: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop',
      odds1: '1.85',
      odds2: '2.10',
      viewers: '12.5K',
      status: 'En Direct',
      prize: '5000?',
    },
    {
      id: 2,
      game: 'League of Legends',
      team1: 'Cloud9',
      team2: 'TSM Academy',
      logo1: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop',
      logo2: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=100&h=100&fit=crop',
      odds1: '1.65',
      odds2: '2.35',
      viewers: '18.2K',
      status: 'En Direct',
      prize: '8000?',
    },
    {
      id: 3,
      game: 'CS:GO',
      team1: 'FaZe Clan',
      team2: 'Natus Vincere',
      logo1: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop',
      logo2: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=100&h=100&fit=crop',
      odds1: '1.95',
      odds2: '1.95',
      viewers: '25.8K',
      status: 'En Direct',
      prize: '12000?',
    },
  ];

  const upcomingMatches = [
    { game: 'Valorant', teams: 'Sentinels vs 100 Thieves', time: '2h 30m', prize: '6000?' },
    { game: 'Rocket League', teams: 'G2 Esports vs Team Vitality', time: '4h 15m', prize: '4500?' },
    { game: 'Dota 2', teams: 'OG vs Team Secret', time: '6h 00m', prize: '15000?' },
  ];

  const statsData = [
    { name: 'Lun', paris: 120, gains: 85 },
    { name: 'Mar', paris: 150, gains: 110 },
    { name: 'Mer', paris: 180, gains: 125 },
    { name: 'Jeu', paris: 220, gains: 165 },
    { name: 'Ven', paris: 280, gains: 200 },
    { name: 'Sam', paris: 350, gains: 280 },
    { name: 'Dim', paris: 310, gains: 245 },
  ];

  const gamesDistribution = [
    { name: 'Fortnite', value: 35, color: '#06B6D4' },
    { name: 'League of Legends', value: 25, color: '#8B5CF6' },
    { name: 'CS:GO', value: 20, color: '#EC4899' },
    { name: 'Valorant', value: 12, color: '#F59E0B' },
    { name: 'Autres', value: 8, color: '#10B981' },
  ];

  const features = [
    {
      icon: '?',
      title: 'Paris en Temps R?el',
      description: 'Pariez pendant les matchs avec des cotes en direct',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: '??',
      title: 'Paiements S?curis?s',
      description: 'Transactions crypt?es et retraits instantan?s',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: '??',
      title: 'Statistiques Avanc?es',
      description: 'Analyses d?taill?es pour parier intelligemment',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: '??',
      title: 'Bonus & R?compenses',
      description: 'Programme de fid?lit? et promotions exclusives',
      color: 'from-green-500 to-teal-500',
    },
  ];

  const leaderboard = [
    { rank: 1, username: 'ProGamer_X', wins: 127, winRate: '78%', prize: '15.2K?', avatar: '??' },
    { rank: 2, username: 'eSportMaster', wins: 115, winRate: '75%', prize: '12.8K?', avatar: '??' },
    { rank: 3, username: 'BetKing99', wins: 98, winRate: '72%', prize: '9.5K?', avatar: '??' },
    { rank: 4, username: 'LuckyShot', wins: 89, winRate: '69%', prize: '7.3K?', avatar: '??' },
    { rank: 5, username: 'ChampionBet', wins: 76, winRate: '66%', prize: '6.1K?', avatar: '?' },
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-black text-white overflow-hidden" style={{ fontFamily: 'Inter' }}>
      <Header />

      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/30 to-black" />
        
        <motion.div
          className="absolute inset-0"
          style={{ opacity, scale }}
        >
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-tight"
              style={{ fontFamily: 'Orbitron' }}
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              WINALIA
            </motion.h1>
            <motion.p
              className="text-xl sm:text-2xl md:text-3xl mb-8 text-gray-300 font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Pariez sur l&apos;Esport. Gagnez comme un Pro.
            </motion.p>
            <motion.p
              className="text-base sm:text-lg md:text-xl mb-12 text-gray-400 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              La premi?re plateforme de paris esports nouvelle g?n?ration. Paris s?curis?s, gains instantan?s, exp?rience immersive.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <motion.button
                className="px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-cyan-500 to-pink-500 rounded-full shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300"
                whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(6, 182, 212, 0.8)' }}
                whileTap={{ scale: 0.95 }}
              >
                Commencer ? Parier
              </motion.button>
              <motion.button
                className="px-10 py-4 text-lg font-bold text-white border-2 border-cyan-400 rounded-full hover:bg-cyan-400/20 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                D?couvrir les Matchs
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            {[
              { label: 'Paris Actifs', value: '2.5M+', icon: '??' },
              { label: 'Utilisateurs', value: '150K+', icon: '??' },
              { label: 'Gains Vers?s', value: '8.2M?', icon: '??' },
              { label: 'Matchs Live', value: '24/7', icon: '??' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 backdrop-blur-lg rounded-2xl p-6 border border-cyan-500/20"
                whileHover={{ scale: 1.05, borderColor: 'rgba(6, 182, 212, 0.5)' }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-black text-white mb-1" style={{ fontFamily: 'Orbitron' }}>
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="text-cyan-400 text-4xl">?</div>
        </motion.div>
      </section>

      <section id="matches" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron' }}>
              Matchs en Direct
            </h2>
            <p className="text-lg text-gray-400">Pariez maintenant sur les comp?titions esports du moment</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {liveMatches.map((match, index) => (
              <motion.div
                key={match.id}
                className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 backdrop-blur-lg rounded-2xl p-6 border border-cyan-500/20 relative overflow-hidden group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, borderColor: 'rgba(6, 182, 212, 0.6)' }}
              >
                <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg flex items-center gap-1">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  {match.status}
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-400 mb-1">{match.game}</div>
                  <div className="text-lg font-bold text-cyan-400">Prize Pool: {match.prize}</div>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div className="flex flex-col items-center flex-1">
                    <div className="w-16 h-16 rounded-full overflow-hidden mb-2 border-2 border-cyan-500 shadow-lg">
                      <img src={match.logo1} alt={match.team1} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-sm font-semibold text-center">{match.team1}</div>
                  </div>

                  <div className="text-2xl font-black text-white mx-4" style={{ fontFamily: 'Orbitron' }}>VS</div>

                  <div className="flex flex-col items-center flex-1">
                    <div className="w-16 h-16 rounded-full overflow-hidden mb-2 border-2 border-pink-500 shadow-lg">
                      <img src={match.logo2} alt={match.team2} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-sm font-semibold text-center">{match.team2}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <motion.button
                    className="bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-cyan-500/50"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-xs">Cote</div>
                    <div className="text-xl" style={{ fontFamily: 'Orbitron' }}>{match.odds1}</div>
                  </motion.button>
                  <motion.button
                    className="bg-gradient-to-r from-pink-600 to-pink-500 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-pink-500/50"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-xs">Cote</div>
                    <div className="text-xl" style={{ fontFamily: 'Orbitron' }}>{match.odds2}</div>
                  </motion.button>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <span>???</span>
                    <span>{match.viewers} spectateurs</span>
                  </div>
                  <motion.button
                    className="text-cyan-400 hover:text-cyan-300 font-semibold"
                    whileHover={{ scale: 1.1 }}
                  >
                    Voir le stream ?
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 backdrop-blur-lg rounded-2xl p-8 border border-cyan-500/20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 text-white" style={{ fontFamily: 'Orbitron' }}>
              ?? Prochains Matchs
            </h3>
            <div className="space-y-4">
              {upcomingMatches.map((match, index) => (
                <motion.div
                  key={index}
                  className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-gradient-to-r from-indigo-800/30 to-purple-800/30 rounded-lg hover:from-indigo-800/50 hover:to-purple-800/50 transition-all"
                  whileHover={{ scale: 1.02, x: 5 }}
                >
                  <div className="flex-1 mb-2 sm:mb-0">
                    <div className="text-sm text-cyan-400 font-semibold">{match.game}</div>
                    <div className="text-white font-semibold">{match.teams}</div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="text-gray-400">?? {match.prize}</div>
                    <div className="text-cyan-400 font-bold">? Dans {match.time}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="bets" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-purple-900/20 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron' }}>
              Statistiques & Performances
            </h2>
            <p className="text-lg text-gray-400">Analysez les tendances et optimisez vos paris</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 backdrop-blur-lg rounded-2xl p-6 border border-cyan-500/20"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-6 text-white" style={{ fontFamily: 'Orbitron' }}>
                ?? Activit? de la Semaine
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={statsData}>
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(30, 27, 75, 0.95)',
                      border: '1px solid rgba(6, 182, 212, 0.3)',
                      borderRadius: '10px',
                      color: '#fff',
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="paris" stroke="#06B6D4" strokeWidth={3} name="Paris" />
                  <Line type="monotone" dataKey="gains" stroke="#EC4899" strokeWidth={3} name="Gains" />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 backdrop-blur-lg rounded-2xl p-6 border border-cyan-500/20"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-6 text-white" style={{ fontFamily: 'Orbitron' }}>
                ?? R?partition par Jeu
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={gamesDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {gamesDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(30, 27, 75, 0.95)',
                      border: '1px solid rgba(6, 182, 212, 0.3)',
                      borderRadius: '10px',
                      color: '#fff',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="leaderboard" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron' }}>
              ?? Classement des Champions
            </h2>
            <p className="text-lg text-gray-400">Les meilleurs parieurs de la semaine</p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-cyan-500/20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-cyan-600/30 to-pink-600/30">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-white">Rang</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-white">Joueur</th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-white">Victoires</th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-white">Taux de R?ussite</th>
                    <th className="px-6 py-4 text-right text-sm font-bold text-white">Gains Totaux</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((player, index) => (
                    <motion.tr
                      key={index}
                      className="border-b border-gray-800 hover:bg-gradient-to-r hover:from-cyan-900/20 hover:to-pink-900/20 transition-all"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {player.rank <= 3 ? (
                            <span className="text-2xl">
                              {player.rank === 1 ? '??' : player.rank === 2 ? '??' : '??'}
                            </span>
                          ) : (
                            <span className="text-lg font-bold text-gray-400" style={{ fontFamily: 'Orbitron' }}>
                              #{player.rank}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{player.avatar}</span>
                          <span className="font-semibold text-white">{player.username}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-bold text-cyan-400" style={{ fontFamily: 'Orbitron' }}>
                          {player.wins}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="px-3 py-1 bg-gradient-to-r from-green-600 to-green-500 rounded-full text-sm font-bold">
                          {player.winRate}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-xl font-black text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text" style={{ fontFamily: 'Orbitron' }}>
                          {player.prize}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-purple-900/20 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron' }}>
              Pourquoi Winalia ?
            </h2>
            <p className="text-lg text-gray-400">Les avantages qui font la diff?rence</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 backdrop-blur-lg rounded-2xl p-6 border border-cyan-500/20 text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, borderColor: 'rgba(6, 182, 212, 0.6)' }}
              >
                <motion.div
                  className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-4xl shadow-lg group-hover:shadow-2xl transition-shadow`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-3 text-white" style={{ fontFamily: 'Orbitron' }}>
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16 bg-gradient-to-r from-cyan-900/30 via-purple-900/30 to-pink-900/30 backdrop-blur-lg rounded-2xl p-8 md:p-12 border border-cyan-500/20 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl md:text-4xl font-black mb-4 text-white" style={{ fontFamily: 'Orbitron' }}>
              Pr?t ? rejoindre l&apos;aventure ?
            </h3>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Inscrivez-vous maintenant et recevez un bonus de bienvenue de <span className="text-cyan-400 font-bold">50?</span> pour vos premiers paris !
            </p>
            <motion.button
              className="px-12 py-4 text-lg font-bold text-white bg-gradient-to-r from-cyan-500 to-pink-500 rounded-full shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300"
              whileHover={{ scale: 1.1, boxShadow: '0 0 40px rgba(6, 182, 212, 0.8)' }}
              whileTap={{ scale: 0.95 }}
            >
              S&apos;inscrire Gratuitement ??
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
