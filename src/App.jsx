import { useState, useEffect, useRef } from "react";
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PolarRadiusAxis, Cell
} from "recharts";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');`;

const players = [
  { name: "Virat Kohli", country: "IND", role: "Batsman", avg: 53.6, sr: 93.2, runs: 8848, hundreds: 29, fifties: 65, wickets: 4, flag: "🇮🇳" },
  { name: "Babar Azam", country: "PAK", role: "Batsman", avg: 57.1, sr: 88.3, runs: 7234, hundreds: 19, fifties: 45, wickets: 0, flag: "🇵🇰" },
  { name: "Joe Root", country: "ENG", role: "Batsman", avg: 54.9, sr: 85.6, runs: 11428, hundreds: 32, fifties: 61, wickets: 39, flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { name: "Steve Smith", country: "AUS", role: "Batsman", avg: 62.4, sr: 55.4, runs: 9345, hundreds: 32, fifties: 38, wickets: 17, flag: "🇦🇺" },
  { name: "Pat Cummins", country: "AUS", role: "Bowler", avg: 22.1, sr: 51.3, runs: 889, hundreds: 0, fifties: 2, wickets: 280, flag: "🇦🇺" },
  { name: "Jasprit Bumrah", country: "IND", role: "Bowler", avg: 21.9, sr: 49.8, runs: 110, hundreds: 0, fifties: 0, wickets: 195, flag: "🇮🇳" },
];

const oversData = [
  { over: "1-5", runs: 28, wickets: 0 },
  { over: "6-10", runs: 42, wickets: 1 },
  { over: "11-15", runs: 38, wickets: 0 },
  { over: "16-20", runs: 51, wickets: 2 },
  { over: "21-25", runs: 33, wickets: 1 },
  { over: "26-30", runs: 44, wickets: 0 },
  { over: "31-35", runs: 29, wickets: 3 },
  { over: "36-40", runs: 56, wickets: 1 },
  { over: "41-45", runs: 62, wickets: 0 },
  { over: "46-50", runs: 78, wickets: 2 },
];

const teamRadar = [
  { metric: "Batting", IND: 92, AUS: 87, ENG: 83, PAK: 85 },
  { metric: "Bowling", IND: 90, AUS: 94, ENG: 86, PAK: 82 },
  { metric: "Fielding", IND: 85, AUS: 91, ENG: 84, PAK: 78 },
  { metric: "Experience", IND: 95, AUS: 96, ENG: 93, PAK: 80 },
  { metric: "Consistency", IND: 88, AUS: 89, ENG: 85, PAK: 76 },
  { metric: "Pressure", IND: 91, AUS: 92, ENG: 87, PAK: 79 },
];

const recentResults = [
  { match: "IND v AUS", result: "W", margin: "+47 runs", date: "Mar 2" },
  { match: "ENG v PAK", result: "W", margin: "+3 wkts", date: "Feb 28" },
  { match: "IND v ENG", result: "L", margin: "-22 runs", date: "Feb 24" },
  { match: "AUS v PAK", result: "W", margin: "+118 runs", date: "Feb 20" },
  { match: "IND v PAK", result: "W", margin: "+6 wkts", date: "Feb 16" },
  { match: "ENG v AUS", result: "L", margin: "-9 wkts", date: "Feb 12" },
];

const yearlyRuns = [
  { year: "2019", runs: 1377 }, { year: "2020", runs: 842 },
  { year: "2021", runs: 1198 }, { year: "2022", runs: 1690 },
  { year: "2023", runs: 2105 }, { year: "2024", runs: 1834 },
];

const TEAMS = ["IND", "AUS", "ENG", "PAK"];
const TEAM_COLORS = { IND: "#f59e0b", AUS: "#34d399", ENG: "#60a5fa", PAK: "#a78bfa" };

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "rgba(10,14,26,0.95)", border: "1px solid rgba(251,191,36,0.3)",
        borderRadius: 8, padding: "10px 14px", fontFamily: "'DM Mono', monospace",
        fontSize: 12, color: "#e2e8f0"
      }}>
        <p style={{ color: "#fbbf24", marginBottom: 4, fontWeight: 600 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color || "#94a3b8" }}>{p.name}: <span style={{ color: "#f1f5f9" }}>{p.value}</span></p>
        ))}
      </div>
    );
  }
  return null;
};

export default function CricketDashboard() {
  const [activePlayer, setActivePlayer] = useState(0);
  const [activeTeams, setActiveTeams] = useState(["IND", "AUS"]);
  const [animIn, setAnimIn] = useState(false);
  const [ticker, setTicker] = useState(0);

  useEffect(() => {
    setTimeout(() => setAnimIn(true), 100);
    const t = setInterval(() => setTicker(x => (x + 1) % recentResults.length), 3000);
    return () => clearInterval(t);
  }, []);

  const toggleTeam = (team) => {
    setActiveTeams(prev =>
      prev.includes(team)
        ? prev.length > 1 ? prev.filter(t => t !== team) : prev
        : [...prev, team].slice(-3)
    );
  };

  const player = players[activePlayer];

  return (
    <>
      <style>{FONTS}</style>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #050810; }
        .dash { 
          min-height: 100vh; 
          background: #070b18;
          background-image: 
            radial-gradient(ellipse 80% 50% at 20% -10%, rgba(251,191,36,0.07) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 110%, rgba(52,211,153,0.05) 0%, transparent 60%);
          font-family: 'DM Sans', sans-serif;
          color: #e2e8f0;
          padding: 0;
          overflow-x: hidden;
        }
        .header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 22px 36px;
          border-bottom: 1px solid rgba(251,191,36,0.12);
          background: rgba(7,11,24,0.8);
          backdrop-filter: blur(12px);
          position: sticky; top: 0; z-index: 100;
        }
        .logo { display: flex; align-items: center; gap: 14px; }
        .logo-icon {
          width: 40px; height: 40px;
          background: linear-gradient(135deg, #fbbf24, #f59e0b);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px;
          box-shadow: 0 0 20px rgba(251,191,36,0.4);
        }
        .logo-text { font-family: 'Bebas Neue', cursive; font-size: 26px; letter-spacing: 2px; color: #f1f5f9; }
        .logo-sub { font-size: 11px; color: #64748b; letter-spacing: 3px; text-transform: uppercase; margin-top: -4px; font-family: 'DM Mono', monospace; }
        .live-badge {
          display: flex; align-items: center; gap: 8px;
          background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3);
          border-radius: 20px; padding: 6px 14px;
          font-size: 11px; font-family: 'DM Mono', monospace; color: #fca5a5;
          letter-spacing: 2px;
        }
        .live-dot { width: 7px; height: 7px; background: #ef4444; border-radius: 50%; animation: pulse 1.4s infinite; }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.3)} }
        .ticker {
          background: rgba(251,191,36,0.05);
          border-bottom: 1px solid rgba(251,191,36,0.1);
          padding: 9px 36px;
          display: flex; align-items: center; gap: 16px;
          font-family: 'DM Mono', monospace; font-size: 12px;
        }
        .ticker-label { color: #fbbf24; letter-spacing: 2px; font-size: 10px; }
        .ticker-content { color: #94a3b8; }
        .ticker-highlight { color: #f1f5f9; font-weight: 500; }
        .grid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 20px; padding: 28px 36px; }
        .card {
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          padding: 24px;
          transition: border-color 0.3s;
          opacity: ${animIn ? 1 : 0};
          transform: translateY(${animIn ? 0 : 20}px);
          transition: opacity 0.6s ease, transform 0.6s ease, border-color 0.3s;
        }
        .card:hover { border-color: rgba(251,191,36,0.2); }
        .card-title {
          font-family: 'Bebas Neue', cursive;
          font-size: 13px; letter-spacing: 3px; color: #64748b;
          text-transform: uppercase; margin-bottom: 20px;
          display: flex; align-items: center; gap: 8px;
        }
        .card-title::before { content: ''; width: 3px; height: 14px; background: #fbbf24; border-radius: 2px; display: inline-block; }
        .stat-row { display: flex; gap: 16px; margin-bottom: 20px; flex-wrap: wrap; }
        .stat-box {
          flex: 1; min-width: 80px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 10px; padding: 14px 16px;
        }
        .stat-val { font-family: 'Bebas Neue', cursive; font-size: 32px; color: #fbbf24; line-height: 1; }
        .stat-lbl { font-size: 10px; color: #475569; letter-spacing: 2px; text-transform: uppercase; margin-top: 4px; font-family: 'DM Mono', monospace; }
        .player-list { display: flex; flex-direction: column; gap: 8px; }
        .player-item {
          display: flex; align-items: center; gap: 12px;
          padding: 12px 14px; border-radius: 10px;
          cursor: pointer; transition: all 0.2s;
          border: 1px solid transparent;
        }
        .player-item:hover { background: rgba(255,255,255,0.04); }
        .player-item.active { background: rgba(251,191,36,0.08); border-color: rgba(251,191,36,0.25); }
        .player-flag { font-size: 20px; }
        .player-name { font-size: 14px; font-weight: 500; color: #e2e8f0; }
        .player-role { font-size: 11px; color: #475569; font-family: 'DM Mono', monospace; }
        .player-stat { margin-left: auto; font-family: 'Bebas Neue', cursive; font-size: 22px; color: #94a3b8; }
        .player-stat.gold { color: #fbbf24; }
        .result-list { display: flex; flex-direction: column; gap: 10px; }
        .result-item {
          display: flex; align-items: center; justify-content: space-between;
          padding: 11px 14px; border-radius: 10px;
          background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05);
        }
        .result-match { font-size: 13px; font-weight: 500; }
        .result-margin { font-family: 'DM Mono', monospace; font-size: 11px; color: #64748b; }
        .result-badge {
          font-family: 'Bebas Neue', cursive; font-size: 14px; letter-spacing: 1px;
          padding: 3px 10px; border-radius: 6px;
        }
        .result-badge.W { background: rgba(52,211,153,0.1); color: #34d399; border: 1px solid rgba(52,211,153,0.25); }
        .result-badge.L { background: rgba(239,68,68,0.1); color: #f87171; border: 1px solid rgba(239,68,68,0.25); }
        .team-toggle { display: flex; gap: 8px; margin-bottom: 16px; flex-wrap: wrap; }
        .team-btn {
          padding: 6px 14px; border-radius: 8px; font-size: 12px;
          font-family: 'DM Mono', monospace; cursor: pointer;
          border: 1px solid rgba(255,255,255,0.1);
          background: transparent; color: #64748b; transition: all 0.2s;
          letter-spacing: 1px;
        }
        .team-btn.active { color: #070b18; font-weight: 600; }
        .hero-number { font-family: 'Bebas Neue', cursive; font-size: 72px; line-height: 1; color: #fbbf24; }
        .hero-label { font-size: 11px; color: #475569; letter-spacing: 3px; text-transform: uppercase; font-family: 'DM Mono', monospace; }
        .progress-bar { height: 4px; background: rgba(255,255,255,0.07); border-radius: 2px; overflow: hidden; margin-top: 6px; }
        .progress-fill { height: 100%; border-radius: 2px; background: linear-gradient(90deg, #fbbf24, #f59e0b); transition: width 1s ease; }
        .col-1 { grid-column: span 1; }
        .col-2 { grid-column: span 2; }
        .col-3 { grid-column: span 3; }
        .col-4 { grid-column: span 4; }
        .col-5 { grid-column: span 5; }
        .col-6 { grid-column: span 6; }
        .col-7 { grid-column: span 7; }
        .col-8 { grid-column: span 8; }
        .col-12 { grid-column: span 12; }
        @media(max-width:900px) {
          .grid { grid-template-columns: 1fr 1fr; padding: 16px; gap: 14px; }
          .col-3,.col-4,.col-5,.col-6,.col-7,.col-8,.col-12 { grid-column: span 2; }
          .header { padding: 16px 20px; }
          .ticker { padding: 8px 20px; }
          .hero-number { font-size: 52px; }
        }
        @media(max-width:560px) {
          .grid { grid-template-columns: 1fr; }
          .col-2,.col-3,.col-4 { grid-column: span 1; }
        }
        .shimmer {
          background: linear-gradient(90deg, rgba(255,255,255,0.03) 25%, rgba(255,255,255,0.07) 50%, rgba(255,255,255,0.03) 75%);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        .divider { height: 1px; background: rgba(255,255,255,0.06); margin: 16px 0; }
        .player-detail { display: flex; align-items: center; gap: 20px; margin-bottom: 20px; }
        .player-avatar {
          width: 64px; height: 64px; border-radius: 14px;
          background: linear-gradient(135deg, rgba(251,191,36,0.2), rgba(251,191,36,0.05));
          border: 2px solid rgba(251,191,36,0.3);
          display: flex; align-items: center; justify-content: center;
          font-size: 32px;
        }
        .player-info-name { font-family: 'Bebas Neue', cursive; font-size: 28px; letter-spacing: 1px; color: #f1f5f9; }
        .player-info-sub { font-size: 12px; color: #64748b; font-family: 'DM Mono', monospace; margin-top: 2px; }
        .tag {
          display: inline-block; padding: 3px 10px; border-radius: 6px;
          font-size: 10px; font-family: 'DM Mono', monospace; letter-spacing: 1px;
          background: rgba(251,191,36,0.1); color: #fbbf24;
          border: 1px solid rgba(251,191,36,0.2); margin-top: 6px;
        }
      `}</style>

      <div className="dash">
        {/* Header */}
        <div className="header">
          <div className="logo">
            <div className="logo-icon">🏏</div>
            <div>
              <div className="logo-text">CricViz Pro</div>
              <div className="logo-sub">Elite Cricket Analytics</div>
            </div>
          </div>
          <div className="live-badge">
            <div className="live-dot" />
            LIVE DATA
          </div>
        </div>

        {/* Ticker */}
        <div className="ticker">
          <span className="ticker-label">▶ RECENT</span>
          <span className="ticker-content">
            <span className="ticker-highlight">{recentResults[ticker].match}</span>
            &nbsp;·&nbsp;{recentResults[ticker].result === "W" ? "✓ Won" : "✗ Lost"} by {recentResults[ticker].margin}
            &nbsp;·&nbsp;{recentResults[ticker].date}
          </span>
        </div>

        {/* Main Grid */}
        <div className="grid">

          {/* KPI Cards */}
          {[
            { val: "3,842", lbl: "Total Runs (2024)", accent: "#fbbf24" },
            { val: "247", lbl: "Wickets Taken", accent: "#34d399" },
            { val: "62.4", lbl: "Top Avg (Smith)", accent: "#60a5fa" },
            { val: "14", lbl: "Matches Played", accent: "#a78bfa" },
          ].map((k, i) => (
            <div key={i} className="card col-3" style={{ animationDelay: `${i * 80}ms`, transitionDelay: `${i * 80}ms` }}>
              <div className="card-title">{k.lbl}</div>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 52, color: k.accent, lineHeight: 1 }}>{k.val}</div>
            </div>
          ))}

          {/* Runs per Over Chart */}
          <div className="card col-8" style={{ transitionDelay: "320ms" }}>
            <div className="card-title">Runs Per Over Segment — IND vs AUS</div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={oversData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="runsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="over" tick={{ fill: "#475569", fontSize: 11, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 11, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="runs" name="Runs" stroke="#fbbf24" strokeWidth={2.5} fill="url(#runsGrad)" dot={{ fill: "#fbbf24", r: 3, strokeWidth: 0 }} activeDot={{ r: 5, fill: "#fbbf24" }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Results */}
          <div className="card col-4" style={{ transitionDelay: "400ms" }}>
            <div className="card-title">Recent Results</div>
            <div className="result-list">
              {recentResults.map((r, i) => (
                <div className="result-item" key={i}>
                  <div>
                    <div className="result-match">{r.match}</div>
                    <div className="result-margin">{r.margin} · {r.date}</div>
                  </div>
                  <div className={`result-badge ${r.result}`}>{r.result === "W" ? "WIN" : "LOSS"}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Player Spotlight */}
          <div className="card col-4" style={{ transitionDelay: "480ms" }}>
            <div className="card-title">Player Spotlight</div>
            <div className="player-detail">
              <div className="player-avatar">{player.flag}</div>
              <div>
                <div className="player-info-name">{player.name}</div>
                <div className="player-info-sub">{player.country} · {player.role}</div>
                <div className="tag">{player.role.toUpperCase()}</div>
              </div>
            </div>
            <div className="stat-row">
              <div className="stat-box">
                <div className="stat-val">{player.avg}</div>
                <div className="stat-lbl">Average</div>
              </div>
              <div className="stat-box">
                <div className="stat-val">{player.sr}</div>
                <div className="stat-lbl">Strike Rate</div>
              </div>
              <div className="stat-box">
                <div className="stat-val">{player.hundreds}</div>
                <div className="stat-lbl">100s</div>
              </div>
            </div>
            {[
              { lbl: "Batting Avg", val: player.avg, max: 80 },
              { lbl: "Strike Rate", val: player.sr, max: 120 },
            ].map((bar, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#475569", fontFamily: "DM Mono", marginBottom: 4 }}>
                  <span>{bar.lbl}</span><span style={{ color: "#94a3b8" }}>{bar.val}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${(bar.val / bar.max) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Player Leaderboard */}
          <div className="card col-4" style={{ transitionDelay: "560ms" }}>
            <div className="card-title">Top Performers</div>
            <div className="player-list">
              {players.map((p, i) => (
                <div key={i} className={`player-item ${i === activePlayer ? "active" : ""}`} onClick={() => setActivePlayer(i)}>
                  <div style={{ fontFamily: "Bebas Neue", fontSize: 16, color: i < 3 ? "#fbbf24" : "#334155", width: 20 }}>{i + 1}</div>
                  <div className="player-flag">{p.flag}</div>
                  <div>
                    <div className="player-name">{p.name}</div>
                    <div className="player-role">{p.role}</div>
                  </div>
                  <div className={`player-stat ${i === activePlayer ? "gold" : ""}`}>
                    {p.role === "Bowler" ? p.wickets + "w" : p.avg}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team Radar */}
          <div className="card col-6" style={{ transitionDelay: "640ms" }}>
            <div className="card-title">Team Comparison — Radar</div>
            <div className="team-toggle">
              {TEAMS.map(t => (
                <button
                  key={t}
                  className={`team-btn ${activeTeams.includes(t) ? "active" : ""}`}
                  onClick={() => toggleTeam(t)}
                  style={activeTeams.includes(t) ? { background: TEAM_COLORS[t], borderColor: TEAM_COLORS[t] } : {}}
                >{t}</button>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={teamRadar} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
                <PolarGrid stroke="rgba(255,255,255,0.07)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "#64748b", fontSize: 11, fontFamily: "DM Mono" }} />
                <PolarRadiusAxis angle={90} domain={[60, 100]} tick={false} axisLine={false} />
                {activeTeams.map(t => (
                  <Radar key={t} name={t} dataKey={t} stroke={TEAM_COLORS[t]} fill={TEAM_COLORS[t]} fillOpacity={0.12} strokeWidth={2} dot={{ fill: TEAM_COLORS[t], r: 3 }} />
                ))}
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Yearly Runs */}
          <div className="card col-6" style={{ transitionDelay: "720ms" }}>
            <div className="card-title">Kohli — Yearly Run Tally</div>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={yearlyRuns} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="year" tick={{ fill: "#475569", fontSize: 11, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#475569", fontSize: 11, fontFamily: "DM Mono" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="runs" name="Runs" radius={[6, 6, 0, 0]}>
                  {yearlyRuns.map((_, i) => (
                    <Cell key={i} fill={i === yearlyRuns.length - 2 ? "#fbbf24" : "rgba(251,191,36,0.3)"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Footer bar */}
          <div className="col-12" style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: 0.4, fontSize: 11, fontFamily: "DM Mono" }}>
            <span>CricViz Pro · Analytics Engine v3.1</span>
            <span>Data: ICC ODI 2024 · Updated March 2025</span>
            <span>Built with React + Recharts</span>
          </div>

        </div>
      </div>
    </>
  );
}