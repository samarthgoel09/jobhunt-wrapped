// Status normalization
export function normalizeStatus(status) {
  const s = (status || '').toLowerCase().trim();
  
  if (['ghosted', 'no response', 'no_response', 'pending', 'waiting'].includes(s)) {
    return 'Ghosted';
  }
  if (['rejected', 'declined', 'no', 'closed'].includes(s)) {
    return 'Rejected';
  }
  if (['interview', 'interviewing', 'phone screen', 'screen', 'oa', 'online assessment', 'technical'].includes(s)) {
    return 'Interview';
  }
  if (['offer', 'accepted', 'hired'].includes(s)) {
    return 'Offer';
  }
  if (['applied', 'submitted', 'sent'].includes(s)) {
    return 'Applied';
  }
  
  return 'Applied';
}

// Parse CSV data
export function parseCSV(text) {
  const lines = text.trim().split('\n');
  if (lines.length < 2) return [];
  
  const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
  const data = [];
  
  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length >= 2) {
      const row = {};
      headers.forEach((header, idx) => {
        row[header] = values[idx]?.trim() || '';
      });
      
      data.push({
        company: row.company || row.employer || row.name || 'Unknown',
        role: row.role || row.position || row.title || row.job || 'Unknown',
        location: row.location || row.city || '',
        date: row.date || row.applied || row.application_date || row.dateapplied || '',
        status: normalizeStatus(row.status || row.state || row.result || ''),
        responseDate: row.responsedate || row.response_date || row.replydate || '',
      });
    }
  }
  
  return data;
}

// Handle CSV values with commas inside quotes
function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  
  return result;
}

// Parse JSON data
export function parseJSON(text) {
  try {
    const parsed = JSON.parse(text);
    const array = Array.isArray(parsed) ? parsed : [parsed];
    
    return array.map(item => ({
      company: item.company || item.employer || item.name || 'Unknown',
      role: item.role || item.position || item.title || item.job || 'Unknown',
      location: item.location || item.city || '',
      date: item.date || item.applied || item.applicationDate || '',
      status: normalizeStatus(item.status || item.state || item.result || ''),
      responseDate: item.responseDate || item.response_date || '',
    }));
  } catch {
    return [];
  }
}

// Calculate all stats from application data
export function calculateStats(data) {
  const total = data.length;
  
  if (total === 0) {
    return getEmptyStats();
  }
  
  // Status breakdown
  const statusCounts = {
    Ghosted: 0,
    Rejected: 0,
    Interview: 0,
    Offer: 0,
    Applied: 0,
  };
  
  data.forEach(app => {
    const status = app.status || 'Applied';
    if (statusCounts[status] !== undefined) {
      statusCounts[status]++;
    } else {
      statusCounts.Applied++;
    }
  });
  
  // Combine Applied and Ghosted for display (Applied that are pending = Ghosted)
  statusCounts.Ghosted += statusCounts.Applied;
  statusCounts.Applied = 0;
  
  // Percentages
  const ghostedPercent = Math.round((statusCounts.Ghosted / total) * 100);
  const rejectedPercent = Math.round((statusCounts.Rejected / total) * 100);
  const interviewPercent = Math.round((statusCounts.Interview / total) * 100);
  const offerPercent = Math.round((statusCounts.Offer / total) * 100);
  
  // Interview rate (interviews + offers / total)
  const interviewRate = ((statusCounts.Interview + statusCounts.Offer) / total * 100).toFixed(1);
  
  // Offer rate
  const offerRate = (statusCounts.Offer / total * 100).toFixed(1);
  
  // Top roles
  const roleCounts = {};
  data.forEach(app => {
    const role = app.role || 'Unknown';
    roleCounts[role] = (roleCounts[role] || 0) + 1;
  });
  const topRoles = Object.entries(roleCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([role, count]) => ({ role, count }));
  
  // Top companies
  const companyCounts = {};
  data.forEach(app => {
    const company = app.company || 'Unknown';
    companyCounts[company] = (companyCounts[company] || 0) + 1;
  });
  const topCompanies = Object.entries(companyCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([company, count]) => ({ company, count }));
  
  // Applications by day of week
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayCounts = [0, 0, 0, 0, 0, 0, 0];
  
  data.forEach(app => {
    if (app.date) {
      try {
        const date = new Date(app.date);
        if (!isNaN(date.getTime())) {
          dayCounts[date.getDay()]++;
        }
      } catch {}
    }
  });
  
  const maxDayIndex = dayCounts.indexOf(Math.max(...dayCounts));
  const luckyDay = dayNames[maxDayIndex];
  const luckyDayCount = dayCounts[maxDayIndex];
  
  // Applications by month
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];
  const monthCounts = {};
  
  data.forEach(app => {
    if (app.date) {
      try {
        const date = new Date(app.date);
        if (!isNaN(date.getTime())) {
          const monthKey = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
          monthCounts[monthKey] = (monthCounts[monthKey] || 0) + 1;
        }
      } catch {}
    }
  });
  
  const peakMonthEntry = Object.entries(monthCounts).sort((a, b) => b[1] - a[1])[0];
  const peakMonth = peakMonthEntry ? peakMonthEntry[0] : 'Unknown';
  const peakMonthCount = peakMonthEntry ? peakMonthEntry[1] : 0;
  
  // Application streak (consecutive days)
  const dates = data
    .filter(app => app.date)
    .map(app => {
      try {
        const d = new Date(app.date);
        return isNaN(d.getTime()) ? null : d.toISOString().split('T')[0];
      } catch {
        return null;
      }
    })
    .filter(Boolean);
  
  const uniqueDates = [...new Set(dates)].sort();
  let maxStreak = 0;
  let currentStreak = 1;
  
  for (let i = 1; i < uniqueDates.length; i++) {
    const prev = new Date(uniqueDates[i - 1]);
    const curr = new Date(uniqueDates[i]);
    const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      currentStreak++;
    } else {
      maxStreak = Math.max(maxStreak, currentStreak);
      currentStreak = 1;
    }
  }
  maxStreak = Math.max(maxStreak, currentStreak);
  
  // Response times
  let fastestResponse = null;
  let slowestResponse = null;
  
  data.forEach(app => {
    if (app.date && app.responseDate && app.status !== 'Ghosted') {
      try {
        const applied = new Date(app.date);
        const responded = new Date(app.responseDate);
        if (!isNaN(applied.getTime()) && !isNaN(responded.getTime())) {
          const days = Math.round((responded - applied) / (1000 * 60 * 60 * 24));
          if (days >= 0) {
            if (fastestResponse === null || days < fastestResponse) {
              fastestResponse = days;
            }
            if (slowestResponse === null || days > slowestResponse) {
              slowestResponse = days;
            }
          }
        }
      } catch {}
    }
  });
  
  // Get personality type
  const personality = getPersonality({
    total,
    ghostedPercent,
    interviewRate: parseFloat(interviewRate),
    maxStreak,
    offerCount: statusCounts.Offer,
    peakMonthCount,
  });
  
  // Get roast
  const roast = getRoast({
    ghostedPercent,
    interviewRate: parseFloat(interviewRate),
    total,
    maxStreak,
  });
  
  return {
    total,
    statusCounts,
    ghostedPercent,
    rejectedPercent,
    interviewPercent,
    offerPercent,
    interviewRate,
    offerRate,
    topRoles,
    topCompanies,
    luckyDay,
    luckyDayCount,
    peakMonth,
    peakMonthCount,
    maxStreak,
    fastestResponse,
    slowestResponse,
    personality,
    roast,
    dayCounts,
    dayNames,
  };
}

function getEmptyStats() {
  return {
    total: 0,
    statusCounts: { Ghosted: 0, Rejected: 0, Interview: 0, Offer: 0, Applied: 0 },
    ghostedPercent: 0,
    rejectedPercent: 0,
    interviewPercent: 0,
    offerPercent: 0,
    interviewRate: '0.0',
    offerRate: '0.0',
    topRoles: [],
    topCompanies: [],
    luckyDay: 'Unknown',
    luckyDayCount: 0,
    peakMonth: 'Unknown',
    peakMonthCount: 0,
    maxStreak: 0,
    fastestResponse: null,
    slowestResponse: null,
    personality: { title: 'The Beginner', emoji: '🌱', desc: 'Everyone starts somewhere!' },
    roast: "Add some applications and we'll roast you properly.",
    dayCounts: [0, 0, 0, 0, 0, 0, 0],
    dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  };
}

function getPersonality({ total, ghostedPercent, interviewRate, maxStreak, offerCount, peakMonthCount }) {
  if (offerCount >= 3) {
    return { 
      title: 'The Chosen One', 
      emoji: '👑', 
      desc: 'Multiple offers? Save some for the rest of us.' 
    };
  }
  if (interviewRate >= 15) {
    return { 
      title: 'The Callback King', 
      emoji: '📞', 
      desc: 'Your resume actually gets read. Impressive.' 
    };
  }
  if (maxStreak >= 30) {
    return { 
      title: 'The Machine', 
      emoji: '🤖', 
      desc: 'Applied every day for a month straight. Respect the grind.' 
    };
  }
  if (total >= 200) {
    return { 
      title: 'The Spray & Prayer', 
      emoji: '🙏', 
      desc: '200+ applications. Quantity is a strategy.' 
    };
  }
  if (ghostedPercent >= 80) {
    return { 
      title: 'The Ghost Whisperer', 
      emoji: '👻', 
      desc: "You've been ghosted so much, you're basically a medium now." 
    };
  }
  if (peakMonthCount >= 50) {
    return { 
      title: 'The Crammer', 
      emoji: '📚', 
      desc: '50+ applications in one month. Deadline energy.' 
    };
  }
  if (total >= 100) {
    return { 
      title: 'The Warrior', 
      emoji: '⚔️', 
      desc: 'Triple digits. Battle-tested and rejection-proof.' 
    };
  }
  if (total >= 50) {
    return { 
      title: 'The Grinder', 
      emoji: '💪', 
      desc: "50+ apps in. You're in it for the long haul." 
    };
  }
  
  return { 
    title: 'The Optimist', 
    emoji: '🌟', 
    desc: 'Just getting started. The world is your oyster.' 
  };
}

function getRoast({ ghostedPercent, interviewRate, total, maxStreak }) {
  const roasts = [];
  
  if (ghostedPercent >= 80) {
    roasts.push("You're basically sending applications into a black hole. The void stares back... and says nothing.");
    roasts.push("More ghosted than a haunted house. Maybe try carrier pigeons next time?");
    roasts.push("At this point, even your applications are starting to ghost YOU.");
  } else if (ghostedPercent >= 60) {
    roasts.push("The silence is deafening. But hey, at least you're consistent!");
    roasts.push("Your inbox is emptier than a recruiter's promises.");
  }
  
  if (interviewRate < 3) {
    roasts.push("Your resume is playing hide and seek with recruiters. It's winning.");
    roasts.push("Have you tried turning your resume off and on again?");
  }
  
  if (total >= 200) {
    roasts.push("200+ applications? At this point, you could start a support group.");
    roasts.push("You've applied to more jobs than LinkedIn has annoying notifications.");
  } else if (total >= 100) {
    roasts.push("Triple-digit rejections. That's not failure, that's experience.");
  }
  
  if (maxStreak >= 14) {
    roasts.push("Two weeks of daily applications? That's not job hunting, that's a lifestyle.");
  }
  
  // Default roasts
  if (roasts.length === 0) {
    roasts.push("You're doing great, sweetie. The job market is just ✨ competitive ✨.");
    roasts.push("Remember: every rejection is just redirection to your dream rejection.");
  }
  
  return roasts[Math.floor(Math.random() * roasts.length)];
}
