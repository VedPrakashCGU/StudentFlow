import { useState } from 'react'
import './StudentFlowGraphic.css'

export default function StudentFlowGraphic() {
  const [hoveredNode, setHoveredNode] = useState(null)

  const nodes = [
    {
      id: 1,
      title: '1. Learn & Skill Up',
      description: 'Master C++, Java, or Python with our phase-based roadmap. Mark off topics as you learn basics, OOP, and Git controls.',
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
        </svg>
      ),
      x: 100,
      y: 80,
      color: '#aa3bff',
      badge: 'Study Planners'
    },
    {
      id: 2,
      title: '2. Practice & Prepare',
      description: 'Take the TCS NQT practice exams to refine coding skills under real-time constraints and analyze your strengths.',
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
        </svg>
      ),
      x: 300,
      y: 160,
      color: '#00d2ff',
      badge: 'NQT Assessment'
    },
    {
      id: 3,
      title: '3. Craft Your Resume',
      description: 'Create elegant, clean ATS-friendly placement resumes with our integrated real-time markup builder.',
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      ),
      x: 120,
      y: 280,
      color: '#ff007f',
      badge: 'Resume Builder'
    },
    {
      id: 4,
      title: '4. Apply & Track',
      description: 'Track applications, interviews, offers, and company statuses in a visual board to secure your dream offer.',
      icon: (
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
        </svg>
      ),
      x: 320,
      y: 360,
      color: '#00ffaa',
      badge: 'Job Tracker'
    }
  ]

  return (
    <div className="flowPanel">
      <div className="flowHeader">
        <div className="flowLogo">
          <span className="logoGlow"></span>
          <svg className="logoIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
          <span className="logoText">StudentFlow</span>
        </div>
        <p className="flowTagline">The ultimate placement & success workflow for students.</p>
      </div>

      <div className="flowGraphicWrapper">
        <svg className="flowSvg" viewBox="0 0 420 440">
          <defs>
            <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#aa3bff" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#ff007f" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00ffaa" stopOpacity="0.8" />
            </linearGradient>
            <filter id="shadowFilter" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#0f0b1a" floodOpacity="0.12" />
            </filter>
            <filter id="glowFilter" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Animated Connecting Path */}
          <path
            className="flowPath"
            d="M 100 80 C 220 80, 180 160, 300 160 C 260 220, 180 220, 120 280 C 180 340, 240 360, 320 360"
            fill="none"
            stroke="url(#flowGrad)"
            strokeWidth="5"
            strokeLinecap="round"
            filter="url(#glowFilter)"
          />

          {/* Pulsing overlay line */}
          <path
            className="flowPathPulse"
            d="M 100 80 C 220 80, 180 160, 300 160 C 260 220, 180 220, 120 280 C 180 340, 240 360, 320 360"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="12 40"
          />

          {/* Interactive Nodes */}
          {nodes.map((node) => {
            const isHovered = hoveredNode === node.id
            return (
              <g
                key={node.id}
                className={`flowNode ${isHovered ? 'hovered' : ''}`}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                style={{ cursor: 'pointer' }}
              >
                {/* Glow rings around nodes */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="30"
                  fill="transparent"
                  stroke={node.color}
                  strokeWidth="2"
                  className="pulsingRing"
                  opacity={isHovered ? 0.8 : 0.4}
                />
                
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="24"
                  fill="#ffffff"
                  stroke={isHovered ? node.color : '#e5e4e7'}
                  strokeWidth={isHovered ? '3' : '2'}
                  filter="url(#shadowFilter)"
                  className="nodeBg"
                />

                {/* Node number icon wrapper */}
                <g transform={`translate(${node.x - 11}, ${node.y - 11})`} stroke={isHovered ? node.color : '#524b5c'} className="nodeIcon">
                  {node.icon}
                </g>
              </g>
            )
          })}
        </svg>

        {/* Dynamic Detail Card */}
        <div className="flowDetailsCard">
          {hoveredNode ? (
            <div className="detailInner active" style={{ borderLeftColor: nodes[hoveredNode - 1].color }}>
              <span className="detailBadge" style={{ background: `${nodes[hoveredNode - 1].color}20`, color: nodes[hoveredNode - 1].color }}>
                {nodes[hoveredNode - 1].badge}
              </span>
              <h4 className="detailTitle">{nodes[hoveredNode - 1].title}</h4>
              <p className="detailDesc">{nodes[hoveredNode - 1].description}</p>
            </div>
          ) : (
            <div className="detailInner placeholder">
              <div className="pulseDots">
                <span className="dot" style={{ backgroundColor: '#aa3bff' }}></span>
                <span className="dot" style={{ backgroundColor: '#00d2ff' }}></span>
                <span className="dot" style={{ backgroundColor: '#ff007f' }}></span>
                <span className="dot" style={{ backgroundColor: '#00ffaa' }}></span>
              </div>
              <p className="placeholderText">Hover over any node in the roadmap to explore the student success journey.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
