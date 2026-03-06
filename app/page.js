'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

// ===== DARK WIKIPEDIA PAGES =====
const DARK_WIKI_PAGES = [
  'https://en.wikipedia.org/wiki/Dyatlov_Pass_incident',
  'https://en.wikipedia.org/wiki/Hinterkaifeck_murders',
  'https://en.wikipedia.org/wiki/Cotard_delusion',
  'https://en.wikipedia.org/wiki/UVB-76',
  'https://en.wikipedia.org/wiki/Numbers_station',
  'https://en.wikipedia.org/wiki/Taman_Shud_case',
  'https://en.wikipedia.org/wiki/The_Hands_Resist_Him',
  'https://en.wikipedia.org/wiki/Joyce_Vincent',
  'https://en.wikipedia.org/wiki/Fatal_familial_insomnia',
  'https://en.wikipedia.org/wiki/Capgras_delusion',
  'https://en.wikipedia.org/wiki/List_of_unusual_deaths',
  'https://en.wikipedia.org/wiki/Roanoke_Colony',
  'https://en.wikipedia.org/wiki/Elephant%27s_Foot_(Chernobyl)',
  'https://en.wikipedia.org/wiki/Russian_Sleep_Experiment',
  'https://en.wikipedia.org/wiki/June_and_Jennifer_Gibbons',
  'https://en.wikipedia.org/wiki/Overtoun_Bridge',
  'https://en.wikipedia.org/wiki/Sadako_Sasaki',
  'https://en.wikipedia.org/wiki/Unit_731',
  'https://en.wikipedia.org/wiki/Death_of_Elisa_Lam',
  'https://en.wikipedia.org/wiki/Scaphism',
  'https://en.wikipedia.org/wiki/Rat_king',
  'https://en.wikipedia.org/wiki/Tarrare',
  'https://en.wikipedia.org/wiki/Dancing_plague_of_1518',
  'https://en.wikipedia.org/wiki/The_Dybbuk_Box',
];

// Creepy guestbook entries that escalate
const GUESTBOOK_ENTRIES = [
  // Tier 1 — odd but dismissable
  [
    { name: 'visitor_37', date: '11/02/98', msg: 'cool page!!! :)' },
    { name: 'anonymous', date: '11/03/98', msg: 'how did i get here' },
  ],
  // Tier 2 — unsettling
  [
    { name: '???', date: '??/??/??', msg: 'i remember this page. it was different before.' },
    { name: 'visitor_37', date: '11/02/98', msg: 'cool page!!! :)' },
    { name: 'visitor_37', date: '11/02/98', msg: 'cool page!!! :)' },
    { name: 'visitor_37', date: '11/02/98', msg: 'cool page!!! :)' },
  ],
  // Tier 3 — dread
  [
    { name: 'nobody', date: '01/01/00', msg: 'you keep coming back' },
    { name: 'visitor_37', date: '11/02/98', msg: 'cool page!!! :)' },
    { name: '[deleted]', date: '', msg: 'the counter doesn\'t count visitors. it counts something else.' },
    { name: 'osman', date: '09/14/97', msg: 'i didn\'t make this page. who is updating it?' },
  ],
  // Tier 4 — pure dread
  [
    { name: 'you', date: 'today', msg: 'why can\'t i stop clicking' },
    { name: 'osman', date: '09/14/97', msg: 'please stop visiting my page. i\'m asking nicely.' },
    { name: '', date: '', msg: 'the page was here before the internet. think about that.' },
    { name: 'visitor_' + '█'.repeat(8), date: 'N/A', msg: 'last visitor never left' },
  ],
];

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getTier(corruption) {
  if (corruption <= 3) return 0;
  if (corruption <= 8) return 1;
  if (corruption <= 14) return 2;
  return 3;
}

export default function Home() {
  const [corruption, setCorruption] = useState(0);
  const [visitorCount, setVisitorCount] = useState('000000');
  const [date, setDate] = useState('');

  // Page content states (things that quietly change)
  const [counterDisplay, setCounterDisplay] = useState(null);
  const [dateText, setDateText] = useState('January 14, 1999');
  const [titleText, setTitleText] = useState({ line1: 'OSMAN DJULIC', line2: 'PICKA' });
  const [emailText, setEmailText] = useState('osman@geocities.com');
  const [aboutLines, setAboutLines] = useState(null);
  const [marqueeText, setMarqueeText] = useState(null);
  const [constructionText, setConstructionText] = useState('!! UNDER CONSTRUCTION !!');
  const [badgeTexts, setBadgeTexts] = useState(['Netscape NOW!', 'Made with Notepad', 'HTML 3.2', 'GeoCities']);
  const [guestbookText, setGuestbookText] = useState({ sign: 'Sign My Guestbook!', view: 'View Guestbook' });
  const [footerYear, setFooterYear] = useState('1999');
  const [bestViewedText, setBestViewedText] = useState(null);

  // Guestbook popup
  const [showGuestbook, setShowGuestbook] = useState(false);
  const [guestbookEntries, setGuestbookEntries] = useState(GUESTBOOK_ENTRIES[0]);

  // Subtle visual corruption
  const [pageDim, setPageDim] = useState(false);
  const [subtleFlicker, setSubtleFlicker] = useState(false);
  const [footerExtra, setFooterExtra] = useState(null);

  // Dark link hint
  const [darkLinkHint, setDarkLinkHint] = useState(null);

  // Final state
  const [finalMessage, setFinalMessage] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  const usedWikiPages = useRef(new Set());
  const clickCount = useRef(0);

  useEffect(() => {
    const count = Math.floor(Math.random() * 9000) + 1337;
    setVisitorCount(String(count).padStart(6, '0'));
    const d = new Date();
    setDate(d.toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    }));
  }, []);

  // Get a dark wiki page we haven't used yet
  const getDarkPage = useCallback(() => {
    const unused = DARK_WIKI_PAGES.filter(p => !usedWikiPages.current.has(p));
    const pool = unused.length > 0 ? unused : DARK_WIKI_PAGES;
    const page = pickRandom(pool);
    usedWikiPages.current.add(page);
    return page;
  }, []);

  // ===== TIER 1: UNCANNY — things feel slightly "off" =====
  const tier1Events = useCallback(() => {
    const events = [
      // Counter quietly changes
      () => {
        setCounterDisplay(pickRandom(['001337', '000001', '000000', '000013', '000666']));
      },
      // Date shifts subtly
      () => {
        setDateText(pickRandom([
          'January 15, 1999',  // just one day off
          'January 14, 1999', // same... or is it?
          'January 14, 1998', // year is wrong
          'February 14, 1999',
        ]));
      },
      // One word in the about section changes
      () => {
        setAboutLines(pickRandom([
          'This is the official homepage of OSMAN DJULIC PICKA.\nI made this page all by myself using Notepad!!\nPlease dont steal my HTML code. Thanks.',
          'This is the official homepage of OSMAN DJULIC PICKA.\nI made this page all by myself using Notepad!!\nPlease dont steal my HTML code. Please.',
          'This is the official homepage of OSMAN DJULIC PICKA.\nI made this page all by myself using something.\nPlease dont steal my HTML code. Thanks.',
          'This is the homepage of OSMAN DJULIC PICKA.\nI made this page all by myself using Notepad!!\nPlease dont read my HTML code. Thanks.',
        ]));
      },
      // Guestbook text changes slightly
      () => {
        setGuestbookText({ sign: 'Sign My Guestbook!', view: 'View Guestbook (2 entries)' });
      },
      // Email changes by one character
      () => {
        setEmailText(pickRandom([
          'osman@geocites.com',  // typo
          'osmam@geocities.com', // wrong letter
          'osman@geocities.net', // wrong tld
        ]));
      },
      // Footer year shifts
      () => {
        setFooterYear(pickRandom(['1998', '2000', '1997']));
      },
    ];
    pickRandom(events)();
  }, []);

  // ===== TIER 2: UNSETTLING — something is clearly wrong =====
  const tier2Events = useCallback(() => {
    const events = [
      // About section becomes personally addressed
      () => {
        setAboutLines(pickRandom([
          'About This Page:\nI know you\'re reading this.\nYou\'ve been here before. You just don\'t remember.',
          'About This Page:\nThis page was last edited 3 minutes ago.\nBut nobody has access to edit it.',
          'About This Page:\nThe visitor counter goes up when the page is closed.\nNot when it\'s opened.',
          'About This Page:\nI wrote this page in 1997.\nSo why does it know your screen resolution?',
        ]));
      },
      // Construction text becomes wrong
      () => {
        setConstructionText(pickRandom([
          '!! UNDER OBSERVATION !!',
          '!! DO NOT REFRESH !!',
          '!! SOMEONE ELSE IS HERE !!',
          '!! PAGE AWARE !!',
        ]));
      },
      // Marquee becomes unsettling
      () => {
        setMarqueeText(pickRandom([
          '★彡 Last updated: 3 minutes ago ★彡 But nobody updated it ★彡 The page updates itself ★彡',
          '★彡 You are visitor #1 ★彡 You have always been visitor #1 ★彡 There are no other visitors ★彡',
          '★彡 This page should not exist ★彡 GeoCities shut down in 2009 ★彡 So where are you right now ★彡',
          '★彡 Don\'t read the guestbook ★彡 The guestbook reads you ★彡',
        ]));
      },
      // Counter changes to something wrong
      () => {
        setCounterDisplay(pickRandom(['-00001', '000001', '999999', '000000']));
      },
      // Guestbook shows unsettling entry count
      () => {
        setGuestbookText({
          sign: 'Sign My Guestbook!',
          view: pickRandom([
            'View Guestbook (47 entries... all identical)',
            'View Guestbook (1 entry. It\'s yours.)',
            'View Guestbook (entries loading since 1999...)',
          ])
        });
        setGuestbookEntries(GUESTBOOK_ENTRIES[1]);
      },
      // Open a dark wiki page
      () => {
        const page = getDarkPage();
        const name = decodeURIComponent(page.split('/wiki/')[1]).replace(/_/g, ' ');
        setDarkLinkHint(name);
        window.open(page, '_blank');
      },
      // Badge changes
      () => {
        setBadgeTexts(prev => {
          const n = [...prev];
          const idx = Math.floor(Math.random() * 4);
          const creepy = ['LISTED MISSING', 'NOT FOUND', 'ERROR 1997', 'EXPIRED'];
          n[idx] = creepy[idx];
          return n;
        });
      },
    ];
    pickRandom(events)();
  }, [getDarkPage]);

  // ===== TIER 3: DREAD — the page is actively wrong =====
  const tier3Events = useCallback(() => {
    const events = [
      // Title changes to something that feels wrong
      () => {
        setTitleText(pickRandom([
          { line1: 'OSMAN DJULIC', line2: 'WAS HERE' },
          { line1: 'YOU FOUND', line2: 'THIS PAGE' },
          { line1: 'WHO IS', line2: 'OSMAN DJULIC' },
          { line1: 'OSMAN DJULIC', line2: 'IS WATCHING' },
          { line1: 'COME', line2: 'CLOSER' },
        ]));
      },
      // About becomes deeply wrong
      () => {
        setAboutLines(pickRandom([
          'This page was reported to GeoCities abuse team 14 times.\nIt was taken down 14 times.\nIt came back 15 times.',
          'Osman Djulic is not a real person.\nThis has been confirmed.\nSo who made this page?',
          'Every person who signed the guestbook\nused the same IP address.\nIncluding you.',
          'The HTML source of this page contains\n3,847 lines of code.\nBut only 200 are visible.\nWhat are the rest doing?',
        ]));
      },
      // Open dark wiki page + update marquee about it
      () => {
        const page = getDarkPage();
        window.open(page, '_blank');
        const name = decodeURIComponent(page.split('/wiki/')[1]).replace(/_/g, ' ');
        setMarqueeText(`★彡 Why did this page just open "${name}"? ★彡 This is a static HTML page from 1999 ★彡 It shouldn't be able to do that ★彡`);
      },
      // Subtly dim the page
      () => {
        setPageDim(true);
        setFooterExtra('Note: If the page appears darker, this is normal. Do not adjust your monitor.');
      },
      // Guestbook becomes deeply wrong
      () => {
        setGuestbookEntries(GUESTBOOK_ENTRIES[2]);
        setGuestbookText({ sign: 'Do Not Sign', view: 'View Guestbook (read only)' });
      },
      // Best viewed text becomes wrong
      () => {
        setBestViewedText(pickRandom([
          'This page is best viewed alone.\nAt night.\nWith the lights off.',
          'This page is best viewed once.\nDo not return.\nDo not bookmark.',
          'This page has been viewed 1 time.\nEvery visit is the first visit.\nThis is not a cache issue.',
        ]));
      },
      // Email becomes a plea
      () => {
        setEmailText(pickRandom([
          'please.stop@reading.this',
          'osman@deceased.net',
          'no.one@is.here.com',
          'help@me.please',
        ]));
      },
      // Open 2 dark pages at once
      () => {
        window.open(getDarkPage(), '_blank');
        setTimeout(() => window.open(getDarkPage(), '_blank'), 1500);
      },
    ];
    pickRandom(events)();
  }, [getDarkPage]);

  // ===== TIER 4: EXISTENTIAL DREAD =====
  const tier4Events = useCallback(() => {
    const events = [
      // Open 3 dark pages rapidly
      () => {
        window.open(getDarkPage(), '_blank');
        setTimeout(() => window.open(getDarkPage(), '_blank'), 800);
        setTimeout(() => window.open(getDarkPage(), '_blank'), 1600);
        setMarqueeText('★彡 stop ★彡 clicking ★彡 stop ★彡 clicking ★彡 stop ★彡 clicking ★彡');
      },
      // Everything changes at once
      () => {
        setTitleText({ line1: 'PLEASE', line2: 'LEAVE' });
        setConstructionText('!! YOU WERE WARNED !!');
        setAboutLines('There is nothing about this page.\nThere is nothing about you.\nThere is nothing.');
        setCounterDisplay('000000');
        setGuestbookText({ sign: '(disabled)', view: '(disabled)' });
      },
      // The page acknowledges what it is
      () => {
        setAboutLines(
          'You\'re on a webpage made by a stranger.\n' +
          'Clicking things you don\'t understand.\n' +
          'Opening pages you can\'t unread.\n' +
          'And you haven\'t stopped yet.\n\n' +
          'What does that say about you?'
        );
        window.open(getDarkPage(), '_blank');
      },
      // Counter counts down
      () => {
        setCounterDisplay('000003');
        setTimeout(() => setCounterDisplay('000002'), 2000);
        setTimeout(() => setCounterDisplay('000001'), 4000);
        setTimeout(() => {
          setCounterDisplay('000000');
          setFooterExtra('Countdown complete.');
        }, 6000);
      },
      // Final: the page "dies"
      () => {
        setGameOver(true);
        setFinalMessage('loading');
        setTimeout(() => setFinalMessage('text1'), 2000);
        setTimeout(() => setFinalMessage('text2'), 5000);
        setTimeout(() => setFinalMessage('text3'), 8000);
        setTimeout(() => {
          setFinalMessage('end');
          setTimeout(() => {
            // Reset everything
            setFinalMessage(null);
            setGameOver(false);
            setCorruption(0);
            setCounterDisplay(null);
            setDateText('January 14, 1999');
            setTitleText({ line1: 'OSMAN DJULIC', line2: 'PICKA' });
            setEmailText('osman@geocities.com');
            setAboutLines(null);
            setMarqueeText(null);
            setConstructionText('!! UNDER CONSTRUCTION !!');
            setBadgeTexts(['Netscape NOW!', 'Made with Notepad', 'HTML 3.2', 'GeoCities']);
            setGuestbookText({ sign: 'Sign My Guestbook!', view: 'View Guestbook' });
            setGuestbookEntries(GUESTBOOK_ENTRIES[0]);
            setFooterYear('1999');
            setBestViewedText(null);
            setPageDim(false);
            setSubtleFlicker(false);
            setFooterExtra(null);
            setDarkLinkHint(null);
            setShowGuestbook(false);
            clickCount.current = 0;
            usedWikiPages.current.clear();
          }, 6000);
        }, 11000);
      },
    ];
    pickRandom(events)();
  }, [getDarkPage]);

  // ===== CLICK HANDLER =====
  const onTriggerClick = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (gameOver) return;

    clickCount.current++;
    const increment = Math.floor(Math.random() * 3) + 1;

    setCorruption(prev => {
      const newLevel = prev + increment;
      const tier = getTier(newLevel);

      setTimeout(() => {
        if (tier === 0) tier1Events();
        else if (tier === 1) tier2Events();
        else if (tier === 2) tier3Events();
        else tier4Events();
      }, 50);

      // Update guestbook tier passively
      if (tier >= 1) setGuestbookEntries(GUESTBOOK_ENTRIES[Math.min(tier, 3)]);

      return newLevel;
    });
  }, [gameOver, tier1Events, tier2Events, tier3Events, tier4Events]);

  const handleMainClick = useCallback((e) => {
    e.preventDefault();
    window.open('https://en.wikipedia.org/wiki/Special:Random', '_blank');
  }, []);

  // Handle guestbook view
  const onViewGuestbook = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowGuestbook(true);
    // Also trigger a scare
    onTriggerClick(e);
  }, [onTriggerClick]);

  const stars = ['★', '☆', '★', '☆', '★', '☆', '★', '☆', '★'];
  const emojis = ['♦', '♠', '♣', '♥', '☻', '♦', '♠', '♣', '♥', '☻'];
  const defaultMarquee = `★彡 Welcome to my personal homepage!!! ★彡 Last updated: ${dateText} ★彡 Sign my guestbook!! ★彡 You are visitor #${counterDisplay || visitorCount}!! ★彡 Check out my links page ★彡`;

  const tier = getTier(corruption);

  const defaultAbout = 'This is the official homepage of OSMAN DJULIC PICKA.\nI made this page all by myself using Notepad!!\nPlease dont steal my HTML code. Thanks.';

  // ===== FINAL SEQUENCE OVERLAY =====
  if (finalMessage) {
    return (
      <div className="final-overlay">
        {finalMessage === 'loading' && (
          <div className="final-text final-subtle">...</div>
        )}
        {finalMessage === 'text1' && (
          <div className="final-text final-subtle">
            This page was made in 1997.<br />
            The person who made it is gone.
          </div>
        )}
        {finalMessage === 'text2' && (
          <div className="final-text final-subtle">
            But the page is still here.<br />
            And so are you.<br />
            <br />
            Why?
          </div>
        )}
        {finalMessage === 'text3' && (
          <div className="final-text final-subtle">
            Some pages on the internet exist for no reason.<br />
            Some people click on things for no reason.<br />
            <br />
            You clicked {clickCount.current} times.<br />
            <br />
            None of them mattered.
          </div>
        )}
        {finalMessage === 'end' && (
          <div className="final-text final-end">
            <span style={{ fontFamily: 'Comic Sans MS, cursive', color: '#00FF00' }}>
              Thanks for visiting my homepage!! 😊
            </span>
            <br /><br />
            <span style={{ fontSize: '12px', color: '#333' }}>
              — osman, 1997
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`${pageDim ? 'page-dimmed' : ''} ${subtleFlicker ? 'subtle-flicker' : ''} ${tier >= 2 ? 'corruption-high' : ''} ${tier >= 3 ? 'corruption-extreme' : ''}`}>
      {/* Guestbook popup */}
      {showGuestbook && (
        <div className="guestbook-overlay" onClick={() => setShowGuestbook(false)}>
          <div className="guestbook-popup" onClick={e => e.stopPropagation()}>
            <div className="guestbook-titlebar">
              <span>📖 Guestbook — osman&apos;s homepage</span>
              <button onClick={() => setShowGuestbook(false)}>✕</button>
            </div>
            <div className="guestbook-content">
              <table className="guestbook-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Date</th>
                    <th>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {guestbookEntries.map((entry, i) => (
                    <tr key={i}>
                      <td>{entry.name}</td>
                      <td>{entry.date}</td>
                      <td>{entry.msg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="guestbook-footer-note">
                {tier >= 2 && (
                  <span style={{ color: '#666', fontSize: '10px' }}>
                    {pickRandom([
                      'Note: Guestbook entries cannot be deleted.',
                      'Note: All guestbook entries are permanent.',
                      'Note: IP addresses are logged.',
                    ])}
                  </span>
                )}
              </div>
            </div>
            <div className="guestbook-close-area">
              <button onClick={() => setShowGuestbook(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Dark link hint floating text */}
      {darkLinkHint && (
        <div className="dark-link-hint" onClick={() => setDarkLinkHint(null)}>
          why did that just open?
        </div>
      )}

      {/* ====== MAIN PAGE ====== */}
      <div className="top-banner" onClick={onTriggerClick}>
        *** WELCOME TO MY HOMEPAGE *** BEST VIEWED IN 800x600 ***
      </div>

      <div className="page-wrapper">
        <div className="page-header" onClick={onTriggerClick}>
          <h2>~ * ~ WELCOME TO THE HOMEPAGE OF ~ * ~</h2>
        </div>

        <hr className="fancy" />

        <div className="marquee-container" onClick={onTriggerClick}>
          <div className="marquee-inner">
            {marqueeText || defaultMarquee}
          </div>
        </div>

        <hr className="fancy" />

        <div className="content-area">
          <div className="stars" onClick={onTriggerClick}>
            {stars.map((s, i) => (<span key={i}>{s} </span>))}
          </div>

          <div className="construction" onClick={onTriggerClick}>
            🚧 <span className="blink">{constructionText}</span> 🚧
          </div>

          <hr className="thin" />

          {/* Main clickable title — SAFE ZONE */}
          <a
            href="https://en.wikipedia.org/wiki/Special:Random"
            className="main-link"
            onClick={handleMainClick}
            id="main-link"
          >
            <h1>{titleText.line1}<br />{titleText.line2}</h1>
          </a>

          <div className="click-me" onClick={onTriggerClick}>
            &gt;&gt;&gt; CLICK THE TEXT !!! &lt;&lt;&lt;
          </div>

          <div className="info-text" onClick={onTriggerClick}>
            Click on my name to go to a <em>RANDOM</em> Wikipedia page!!<br />
            Every click is a new adventure!!!
          </div>

          <hr className="thin" />

          <div className="emoji-row" onClick={onTriggerClick}>
            {emojis.map((e, i) => (<span key={i}>{e} </span>))}
          </div>

          <div className="bordered-section" onClick={onTriggerClick}>
            <div className="info-text" style={{ margin: 0, whiteSpace: 'pre-line' }}>
              <strong style={{ color: '#FFFF00' }}>About This Page:</strong><br />
              {aboutLines || defaultAbout}
            </div>
          </div>

          <div className="stars" onClick={onTriggerClick}>
            {stars.map((s, i) => (<span key={i}>{s} </span>))}
          </div>

          <div className="guestbook" onClick={onTriggerClick}>
            📖 <a href="#" onClick={onTriggerClick}>{guestbookText.sign}</a> |{' '}
            <a href="#" onClick={onViewGuestbook}>{guestbookText.view}</a> 📖
            <span className="new-badge">NEW!</span>
          </div>

          <div className="email-link" onClick={onTriggerClick}>
            📧 Email me: {emailText}
          </div>

          <hr className="thin" />

          <div className="badge-area">
            {badgeTexts.map((text, i) => (
              <span
                key={i}
                className={`badge ${i === 0 ? 'badge-blue' : i === 2 ? 'badge-green' : ''} ${text !== ['Netscape NOW!', 'Made with Notepad', 'HTML 3.2', 'GeoCities'][i] ? 'badge-corrupted' : ''}`}
                onClick={onTriggerClick}
              >
                {text}
              </span>
            ))}
          </div>

          <div className="counter-section" onClick={onTriggerClick}>
            <div className="counter-label">You are visitor number:</div>
            <div className="counter-box">
              <span className="counter-digits">
                {counterDisplay || visitorCount}
              </span>
            </div>
          </div>

          <div className="best-viewed" onClick={onTriggerClick} style={{ whiteSpace: 'pre-line' }}>
            {bestViewedText || (
              <>
                This page is best viewed with Netscape Navigator 4.0<br />
                at a resolution of 800x600 pixels
              </>
            )}
          </div>
        </div>

        {/* Webring */}
        <div className="webring-bar">
          <a href="#" onClick={onTriggerClick}>&lt;&lt; Prev</a>
          <span>| This site is part of the <strong style={{ color: '#FFFFFF' }}>Osman WebRing</strong> |</span>
          <a href="#" onClick={onTriggerClick}>Next &gt;&gt;</a>
          <span>| </span>
          <a href="#" onClick={onTriggerClick}>Random</a>
        </div>

        <hr className="fancy" />

        <div className="page-footer" onClick={onTriggerClick}>
          &copy; {footerYear} Osman Djulic. All rights reserved.<br />
          Last updated: {dateText}<br />
          <a href="#" onClick={onTriggerClick}>{emailText}</a><br />
          {footerExtra && (
            <>
              <br />
              <span style={{ color: '#555', fontSize: '10px' }}>{footerExtra}</span>
            </>
          )}
          <br />
          {date && <span>Today is {date}</span>}
        </div>
      </div>
    </div>
  );
}
