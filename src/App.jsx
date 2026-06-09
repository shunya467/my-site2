import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, Search, Mic, Video, Bell, ThumbsUp, ThumbsDown, 
  Share2, Download, Scissors, MoreHorizontal, ChevronDown, 
  ChevronUp, CornerDownRight, MessageSquare, Check, X, 
  Globe, Sun, Moon, CheckCircle2, UserCircle2, ArrowLeft,
  Home, Compass, PlaySquare, Clock, History, ThumbsUp as LikeIcon,
  Flame, ShoppingBag, Music2, Film, Radio, Gamepad2, Newspaper,
  Trophy, Lightbulb, Shirt, Landmark, User, Settings, HelpCircle,
  Flag, MessageSquarePlus, Play, Volume2
} from 'lucide-react';

// --- RICH DATASETS OF MOCK VIDEOS WITH CORRESPONDING DETAILS ---
const MOCK_VIDEOS = [
  {
    id: "dQw4w9WgXcQ",
    title: "Rick Astley - Never Gonna Give You Up (Official Music Video)",
    channelName: "Rick Astley",
    channelAvatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop&crop=faces",
    subscribers: "4.21M subscribers",
    subscribersCount: 4210000,
    views: "1,450,230,812 views",
    viewsCount: 1450230812,
    uploadDate: "Oct 25, 2009",
    likes: "17M",
    likesCount: 17000000,
    duration: "3:32",
    thumbnail: "https://images.unsplash.com/photo-1618609378039-b572f64c5b42?w=640&h=360&fit=crop",
    category: "Music",
    description: "The official video for 'Never Gonna Give You Up' by Rick Astley. \n\nSubscribe to the official Rick Astley YouTube channel: https://RickAstley.lnk.to/YTSubID\n\nFollow Rick:\nFacebook: https://RickAstley.lnk.to/FBID\nTwitter: https://RickAstley.lnk.to/TWID\nInstagram: https://RickAstley.lnk.to/IGID\n\n#RickAstley #NeverGonnaGiveYouUp #80sMusic #RetroPop #RickRoll",
    comments: [
      {
        id: 1,
        author: "RetroVibe80s",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
        content: "Honestly, this song is unironically a masterpiece. The bassline, the vocals, the dance moves... it's pure 80s gold!",
        timestamp: "2 days ago",
        likes: 1240,
        replies: [
          {
            id: 101,
            author: "RickAstleyFan",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
            content: "Agreed. Rick's voice is so deep and powerful, completely unexpected from his look back then!",
            timestamp: "1 day ago",
            likes: 340
          }
        ]
      },
      {
        id: 2,
        author: "TechWiz",
        avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop",
        content: "I got rickrolled by a QR code in a museum yesterday. Can't even be mad, respect the dedication.",
        timestamp: "5 hours ago",
        likes: 543,
        replies: []
      },
      {
        id: 3,
        author: "MemeLord99",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
        content: "Still here in 2026. This song will survive the heat death of the universe.",
        timestamp: "1 week ago",
        likes: 3200,
        replies: []
      }
    ]
  },
  {
    id: "2DbA3-L4S0M",
    title: "Relaxing Nature 4K - Beautiful Flowers and Mountains (Ultra HD)",
    channelName: "Nature Escapes",
    channelAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
    subscribers: "920K subscribers",
    subscribersCount: 920000,
    views: "12,405,112 views",
    viewsCount: 12405112,
    uploadDate: "Mar 15, 2024",
    likes: "432K",
    likesCount: 432000,
    duration: "10:15",
    thumbnail: "https://images.unsplash.com/photo-1472214222541-d510753a4907?w=640&h=360&fit=crop",
    category: "Nature",
    description: "Enjoy this beautiful relaxing video of nature landscapes in 4K UHD. Featuring gorgeous flowers, majestic mountains, and peaceful rivers. Perfect for relaxation, study, and stress relief.\n\nMusic by cinematic artists. Filmed on location in Switzerland and Norway.\n\n#nature #4k #relax #travel #mountains #landscape",
    comments: [
      {
        id: 1,
        author: "ZenMindset",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop",
        content: "This video got me through my final exams. The mountain scenery combined with the soft music is pure peace.",
        timestamp: "3 days ago",
        likes: 852,
        replies: []
      },
      {
        id: 2,
        author: "ExplorerJim",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
        content: "Where exactly was that shot at 02:45? It looks like Lauterbrunnen in Switzerland but I want to be sure!",
        timestamp: "1 week ago",
        likes: 95,
        replies: [
          {
            id: 201,
            author: "Nature Escapes",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
            content: "Yes, you guessed it! That shot was indeed captured in the beautiful Lauterbrunnen valley.",
            timestamp: "6 days ago",
            likes: 120
          }
        ]
      }
    ]
  },
  {
    id: "aqz-KE-bpKQ",
    title: "Big Buck Bunny - Animated Short Film (4K HD Classic)",
    channelName: "Blender Studio",
    channelAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces",
    subscribers: "2.1M subscribers",
    subscribersCount: 2100000,
    views: "45,820,402 views",
    viewsCount: 45820402,
    uploadDate: "Apr 10, 2008",
    likes: "1.2M",
    likesCount: 1200000,
    duration: "9:56",
    thumbnail: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=640&h=360&fit=crop",
    category: "Animation",
    description: "The classic open-source film by Blender Studio. A large and lovable rabbit deals with three bullying rodents.\n\nLearn more at https://studio.blender.org\n\n#animation #blender #3d #classic #cgi #bunny",
    comments: [
      {
        id: 1,
        author: "CGI_Artist",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop",
        content: "Hard to believe this was rendered in 2008. The physics and light modeling hold up surprisingly well today!",
        timestamp: "5 days ago",
        likes: 412,
        replies: []
      },
      {
        id: 2,
        author: "NostalgiaKid",
        avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&h=100&fit=crop",
        content: "Who remember watching this on early YouTube days? The memories are flooding back.",
        timestamp: "2 weeks ago",
        likes: 922,
        replies: []
      }
    ]
  },
  {
    id: "C0DPdy98e4c",
    title: "10 Hours of Gentle Rain Sound - Cozy Bedroom Vibe for Sleep & Study",
    channelName: "Rain Sanctuary",
    channelAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces",
    subscribers: "1.2M subscribers",
    subscribersCount: 1200000,
    views: "34,921,043 views",
    viewsCount: 34921043,
    uploadDate: "Jul 18, 2022",
    likes: "520K",
    likesCount: 520000,
    duration: "10:00:00",
    thumbnail: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=640&h=360&fit=crop",
    category: "Study",
    description: "Gentle rain sounds falling against a cozy bedroom window. Perfect for deep sleep, insomnia relief, studying, and relaxation.\n\nTrack listing:\n00:00 Soft Rain\n03:00 Rain with Light Wind\n06:00 Heavy Rain Downpour\n\n#rain #sleepsounds #studyambient #cozyrain #whitenoise",
    comments: [
      {
        id: 1,
        author: "NightOwl",
        avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=100&h=100&fit=crop",
        content: "If you are reading this because you can't sleep, don't worry. Just close your eyes and listen. You've got this.",
        timestamp: "12 hours ago",
        likes: 3105,
        replies: []
      },
      {
        id: 2,
        author: "StudyHarder",
        avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop",
        content: "This got me through writing a 30-page research paper. Safe to say I'm hooked.",
        timestamp: "3 days ago",
        likes: 1200,
        replies: []
      }
    ]
  },
  {
    id: "tgbNymZ7vqY",
    title: "The Muppets: Bohemian Rhapsody (Official Music Video)",
    channelName: "The Muppets",
    channelAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=faces",
    subscribers: "3.4M subscribers",
    subscribersCount: 3400000,
    views: "189,450,120 views",
    viewsCount: 189450120,
    uploadDate: "Nov 23, 2009",
    likes: "2.5M",
    likesCount: 2500000,
    duration: "4:47",
    thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=640&h=360&fit=crop",
    category: "Music",
    description: "The Muppets perform Queen's Bohemian Rhapsody, featuring Kermit, Miss Piggy, Gonzo, Animal, and more!\n\nSubscribe for more Muppet madness!\n\n#muppets #queen #bohemianrhapsody #classic #funny #kermit",
    comments: [
      {
        id: 1,
        author: "QueenClassic",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
        content: "Freddie Mercury would have absolutely loved this. The theatrical nature of Muppets matches Queen's vibe perfectly.",
        timestamp: "4 days ago",
        likes: 4890,
        replies: []
      },
      {
        id: 2,
        author: "AnimalDrums",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
        content: "Animal shouting 'MAMA!' at the beginning is rent-free in my head forever.",
        timestamp: "1 week ago",
        likes: 1205,
        replies: []
      }
    ]
  },
  {
    id: "9bZkp7q19f0",
    title: "PSY - GANGNAM STYLE(강남스타일) M/V",
    channelName: "officialpsy",
    channelAvatar: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=100&h=100&fit=crop&crop=faces",
    subscribers: "28.5M subscribers",
    subscribersCount: 28500000,
    views: "5,189,203,912 views",
    viewsCount: 5189203912,
    uploadDate: "Jul 15, 2012",
    likes: "27M",
    likesCount: 27000000,
    duration: "4:12",
    thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=640&h=360&fit=crop",
    category: "Music",
    description: "PSY - GANGNAM STYLE(강남스타일) M/V\n\nDownload on iTunes: http://smarturl.it/psygangnam\nPSY - 7th Album '칠집싸이다' Out Now!\n\n#PSY #GANGNAMSTYLE #강남스타일 #KPOP #Dance",
    comments: [
      {
        id: 1,
        author: "KpopLover",
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
        content: "The song that broke the YouTube counter! History was made here.",
        timestamp: "3 days ago",
        likes: 9283,
        replies: []
      },
      {
        id: 2,
        author: "DanceCover",
        avatar: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=100&h=100&fit=crop",
        content: "14 years later and it still gets played at every single wedding and school dance. Unstoppable legend.",
        timestamp: "5 days ago",
        likes: 3820,
        replies: []
      }
    ]
  }
];

const FILTER_CATEGORIES = ["All", "Music", "Nature", "Animation", "Study"];

export default function App() {
  // State variables
  const [activeVideo, setActiveVideo] = useState(MOCK_VIDEOS[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [likedState, setLikedState] = useState(null); // 'like', 'dislike', or null
  const [likesCount, setLikesCount] = useState(activeVideo.likesCount);
  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const [commentInput, setCommentInput] = useState("");
  const [isCommentFocused, setIsCommentFocused] = useState(false);
  const [commentList, setCommentList] = useState(activeVideo.comments);
  const [sortBy, setSortBy] = useState("Top"); // "Top" or "Newest"
  const [toastMessage, setToastMessage] = useState("");
  const [tooltip, setTooltip] = useState({ text: "", visible: false, x: 0, y: 0 });
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  // Sync likes and comments when video changes
  useEffect(() => {
    setLikesCount(activeVideo.likesCount);
    setCommentList(activeVideo.comments);
    setIsSubscribed(false);
    setLikedState(null);
    setIsDescExpanded(false);
    setCommentInput("");
    setIsCommentFocused(false);
  }, [activeVideo]);

  // Handle Subscribe Button Click
  const handleSubscribeToggle = () => {
    if (isSubscribed) {
      setIsSubscribed(false);
      showToast(`Unsubscribed from ${activeVideo.channelName}`);
    } else {
      setIsSubscribed(true);
      showToast(`Subscribed to ${activeVideo.channelName} with notifications`);
    }
  };

  // Toast notifications helper
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage("");
    }, 3000);
  };

  // Like Toggle
  const handleLikeToggle = () => {
    if (likedState === 'like') {
      setLikedState(null);
      setLikesCount(prev => prev - 1);
    } else {
      if (likedState === 'dislike') {
        setLikedState('like');
        setLikesCount(prev => prev + 2); // Undo dislike + add like
      } else {
        setLikedState('like');
        setLikesCount(prev => prev + 1);
      }
      showToast("Added to Liked videos");
    }
  };

  // Dislike Toggle
  const handleDislikeToggle = () => {
    if (likedState === 'dislike') {
      setLikedState(null);
    } else {
      if (likedState === 'like') {
        setLikesCount(prev => prev - 1);
      }
      setLikedState('dislike');
    }
  };

  // Format big numbers
  const formatCompact = (num) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
    if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return num.toString();
  };

  // Add Comment
  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentInput.trim()) return;

    const newComment = {
      id: Date.now(),
      author: "CurrentUser",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces", // Current user avatar
      content: commentInput,
      timestamp: "Just now",
      likes: 0,
      replies: []
    };

    const updated = [newComment, ...commentList];
    setCommentList(updated);
    setCommentInput("");
    setIsCommentFocused(false);
    showToast("Comment published");
  };

  // Sort comments
  const sortedComments = [...commentList].sort((a, b) => {
    if (sortBy === "Top") {
      return b.likes - a.likes;
    } else {
      // Newest first
      return b.id - a.id;
    }
  });

  // Like a comment in the list
  const handleLikeComment = (commentId) => {
    setCommentList(prev => prev.map(c => {
      if (c.id === commentId) {
        return { ...c, likes: c.likes + 1 };
      }
      return c;
    }));
  };

  // Filter video recommendations list
  const filteredVideos = MOCK_VIDEOS.filter(video => {
    const matchesCategory = activeFilter === "All" || video.category === activeFilter;
    const matchesSearch = searchQuery === "" || 
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.channelName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Tooltip handler
  const handleMouseEnter = (text, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      text,
      visible: true,
      x: rect.left + rect.width / 2,
      y: rect.bottom + 8
    });
  };

  const handleMouseLeave = () => {
    setTooltip(prev => ({ ...prev, visible: false }));
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-[#f1f1f1] font-sans relative selection:bg-neutral-700 selection:text-white">
      {/* --- TOOLTIP --- */}
      {tooltip.visible && (
        <div 
          className="fixed z-50 bg-[#3f3f3f]/90 text-[11px] font-medium text-white px-2 py-1 rounded shadow-lg pointer-events-none transform -translate-x-1/2 transition-opacity duration-200"
          style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
        >
          {tooltip.text}
        </div>
      )}

      {/* --- TOAST NOTIFICATION --- */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-[#212121] text-white px-4 py-3 rounded-lg border border-neutral-800 shadow-xl flex items-center gap-3 animate-fade-in-up max-w-sm">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-ping"></div>
          <p className="text-sm font-medium">{toastMessage}</p>
        </div>
      )}

      {/* --- TOP NAVIGATION BAR --- */}
      <header className="h-14 flex items-center justify-between px-4 sticky top-0 bg-[#0f0f0f] z-40 border-b border-transparent">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-neutral-800 rounded-full transition active:bg-neutral-700"
            onMouseEnter={(e) => handleMouseEnter("Menu", e)}
            onMouseLeave={handleMouseLeave}
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <a href="#" className="flex items-center gap-1 cursor-pointer select-none">
            {/* Exact YouTube Replica SVG Logo */}
            <div className="flex items-center">
              <svg viewBox="0 0 200 60" className="w-24 h-6 fill-white">
                <path 
                  fill="#FF0000" 
                  d="M63,14.8c-0.7-2.7-2.8-4.8-5.5-5.5C52.6,8,32.5,8,32.5,8s-20.1,0-25,1.3c-2.7,0.7-4.8,2.8-5.5,5.5C0.7,19.7,0.7,30,0.7,30s0,10.3,1.3,15.2c0.7,2.7,2.8,4.8,5.5,5.5c4.9,1.3,25,1.3,25,1.3s20.1,0,25-1.3c2.7-0.7,4.8-2.8,5.5-5.5C64.3,40.3,64.3,30,64.3,30S64.3,19.7,63,14.8z"
                />
                <polygon fill="#FFFFFF" points="26.6,21.5 43.1,30 26.6,38.5" />
                <path d="M84.2,46.2l-5.6-20.2h4.5l2.2,9.8c0.6,2.4,1,4.5,1.3,6.3h0.1c0.3-1.8,0.7-3.9,1.3-6.3l2.3-9.8h4.5l-5.7,20.2v9.7h-4.3V46.2z" />
                <path d="M103.2,26.7c5.9,0,7.9,3.8,7.9,9.8v4.5c0,5.8-2,9.8-7.9,9.8c-5.8,0-7.8-3.9-7.8-9.8v-4.5C95.4,30.6,97.4,26.7,103.2,26.7z M103.2,47.9c2,0,2.6-1.9,2.6-5.4v-5.4c0-3.4-0.6-5.4-2.6-5.4c-2,0-2.6,1.9-2.6,5.4v-5.4C100.6,46,101.2,47.9,103.2,47.9z" />
                <path d="M123.8,42.8v13.1h-3.7v-2.8c-1,2.1-2.7,3.2-5,3.2c-3.4,0-4.6-2.3-4.6-6.7v-6.8h4v6.5c0,2.4,0.4,3.3,1.7,3.3c1.1,0,2.1-0.8,2.5-2v-7.8H123.8z" />
                <path d="M136.2,18.7h-4.2V56h-4V18.7h-4.2v-3.7h12.4V18.7z" />
                <path d="M149.3,42.8v13.1h-3.7v-2.8c-1,2.1-2.7,3.2-5,3.2c-3.4,0-4.6-2.3-4.6-6.7v-6.8h4v6.5c0,2.4,0.4,3.3,1.7,3.3c1.1,0,2.1-0.8,2.5-2v-7.8H149.3z" />
                <path d="M165.7,25.9c2.1,0,3.7,1,4.4,2.7h0.1c-0.1-1.6-0.2-3.1-0.2-4.9V13.8h4V56h-3.4l-0.5-2.4c-0.8,1.8-2.4,2.9-4.6,2.9c-3.5,0-5-2.8-5-9.3v-5C160.5,29.3,162,25.9,165.7,25.9z M165.9,47.7c1.7,0,2.4-1.2,2.4-4.8v-4.5c0-3.6-0.8-4.9-2.4-4.9c-1.7,0-2.4,1.3-2.4,4.9v4.5C163.5,46.5,164.2,47.7,165.9,47.7z" />
                <path d="M188.3,41c0,5.7-1.4,9.3-5.2,9.3c-3.6,0-4.9-2.7-4.9-8.4v-5.6c0-6,1.4-9.6,5.3-9.6c4.5,0,5.1,4.2,4.8,10.6h-6.1v1.6c0,3.2,0.5,4.3,1.9,4.3c1.3,0,1.8-0.9,1.9-3.2L188.3,41z M183.4,34c-1.3,0-1.8,0.9-1.8,4.1v1.3h3.5v-1.3C185.1,34.9,184.6,34,183.4,34z" />
              </svg>
              <span className="text-[10px] text-neutral-400 font-bold self-start mt-0.5 ml-1 select-none">JP</span>
            </div>
          </a>
        </div>

        {/* Center Section (Search Bar) */}
        <div className="flex-1 max-w-[640px] mx-4 flex items-center">
          <form 
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-1 items-center bg-[#121212] rounded-full border border-neutral-700/80 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 overflow-hidden shadow-inner"
          >
            <div className="flex-1 flex items-center px-4">
              <input 
                type="text" 
                placeholder="Search" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-none outline-none text-sm text-white placeholder-neutral-500 h-9"
              />
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={() => setSearchQuery("")}
                  className="text-neutral-400 hover:text-white p-1 rounded-full hover:bg-neutral-800 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            
            <button 
              type="submit"
              className="bg-neutral-800 hover:bg-neutral-700/80 text-neutral-200 border-l border-neutral-700/80 px-6 h-10 flex items-center justify-center transition-colors"
              onMouseEnter={(e) => handleMouseEnter("Search", e)}
              onMouseLeave={handleMouseLeave}
            >
              <Search className="w-5 h-5" />
            </button>
          </form>
          
          <button 
            className="p-2.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-full ml-3 transition active:bg-neutral-600 flex-shrink-0"
            onMouseEnter={(e) => handleMouseEnter("Search with your voice", e)}
            onMouseLeave={handleMouseLeave}
          >
            <Mic className="w-5 h-5" />
          </button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          <button 
            className="p-2 hover:bg-neutral-800 rounded-full text-white transition active:bg-neutral-700"
            onMouseEnter={(e) => handleMouseEnter("Create", e)}
            onMouseLeave={handleMouseLeave}
          >
            <Video className="w-5 h-5" />
          </button>
          
          <div className="relative">
            <button 
              className="p-2 hover:bg-neutral-800 rounded-full text-white transition active:bg-neutral-700"
              onMouseEnter={(e) => handleMouseEnter("Notifications", e)}
              onMouseLeave={handleMouseLeave}
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 bg-red-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-[#0f0f0f]">
                9+
              </span>
            </button>
          </div>

          <button 
            className="w-8 h-8 rounded-full overflow-hidden border border-neutral-800 hover:brightness-95 transition ml-1"
            onMouseEnter={(e) => handleMouseEnter("Your Profile", e)}
            onMouseLeave={handleMouseLeave}
          >
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces" 
              alt="User profile" 
              className="w-full h-full object-cover"
            />
          </button>
        </div>
      </header>

      {/* --- COLLAPSIBLE SIDEBAR DRAWER OVERLAY --- */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* --- COLLAPSIBLE SIDEBAR DRAWER --- */}
      <aside 
        className={`fixed top-0 left-0 bottom-0 w-60 bg-[#0f0f0f] z-50 transform ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out border-r border-neutral-800 overflow-y-auto`}
      >
        <div className="h-14 flex items-center px-4 border-b border-transparent gap-4">
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 hover:bg-neutral-800 rounded-full transition"
          >
            <Menu className="w-5 h-5" />
          </button>
          <a href="#" className="flex items-center gap-1">
            <svg viewBox="0 0 200 60" className="w-24 h-6 fill-white">
              <path fill="#FF0000" d="M63,14.8c-0.7-2.7-2.8-4.8-5.5-5.5C52.6,8,32.5,8,32.5,8s-20.1,0-25,1.3c-2.7,0.7-4.8,2.8-5.5,5.5C0.7,19.7,0.7,30,0.7,30s0,10.3,1.3,15.2c0.7,2.7,2.8,4.8,5.5,5.5c4.9,1.3,25,1.3,25,1.3s20.1,0,25-1.3c2.7-0.7,4.8-2.8,5.5-5.5C64.3,40.3,64.3,30,64.3,30S64.3,19.7,63,14.8z" />
              <polygon fill="#FFFFFF" points="26.6,21.5 43.1,30 26.6,38.5" />
              <path d="M84.2,46.2l-5.6-20.2h4.5l2.2,9.8c0.6,2.4,1,4.5,1.3,6.3h0.1c0.3-1.8,0.7-3.9,1.3-6.3l2.3-9.8h4.5l-5.7,20.2v9.7h-4.3V46.2z" />
              <path d="M103.2,26.7c5.9,0,7.9,3.8,7.9,9.8v4.5c0,5.8-2,9.8-7.9,9.8c-5.8,0-7.8-3.9-7.8-9.8v-4.5C95.4,30.6,97.4,26.7,103.2,26.7z M103.2,47.9c2,0,2.6-1.9,2.6-5.4v-5.4c0-3.4-0.6-5.4-2.6-5.4c-2,0-2.6,1.9-2.6,5.4v-5.4C100.6,46,101.2,47.9,103.2,47.9z" />
              <path d="M123.8,42.8v13.1h-3.7v-2.8c-1,2.1-2.7,3.2-5,3.2c-3.4,0-4.6-2.3-4.6-6.7v-6.8h4v6.5c0,2.4,0.4,3.3,1.7,3.3c1.1,0,2.1-0.8,2.5-2v-7.8H123.8z" />
              <path d="M136.2,18.7h-4.2V56h-4V18.7h-4.2v-3.7h12.4V18.7z" />
              <path d="M149.3,42.8v13.1h-3.7v-2.8c-1,2.1-2.7,3.2-5,3.2c-3.4,0-4.6-2.3-4.6-6.7v-6.8h4v6.5c0,2.4,0.4,3.3,1.7,3.3c1.1,0,2.1-0.8,2.5-2v-7.8H149.3z" />
              <path d="M165.7,25.9c2.1,0,3.7,1,4.4,2.7h0.1c-0.1-1.6-0.2-3.1-0.2-4.9V13.8h4V56h-3.4l-0.5-2.4c-0.8,1.8-2.4,2.9-4.6,2.9c-3.5,0-5-2.8-5-9.3v-5C160.5,29.3,162,25.9,165.7,25.9z M165.9,47.7c1.7,0,2.4-1.2,2.4-4.8v-4.5c0-3.6-0.8-4.9-2.4-4.9c-1.7,0-2.4,1.3-2.4,4.9v4.5C163.5,46.5,164.2,47.7,165.9,47.7z" />
              <path d="M188.3,41c0,5.7-1.4,9.3-5.2,9.3c-3.6,0-4.9-2.7-4.9-8.4v-5.6c0-6,1.4-9.6,5.3-9.6c4.5,0,5.1,4.2,4.8,10.6h-6.1v1.6c0,3.2,0.5,4.3,1.9,4.3c1.3,0,1.8-0.9,1.9-3.2L188.3,41z M183.4,34c-1.3,0-1.8,0.9-1.8,4.1v1.3h3.5v-1.3C185.1,34.9,184.6,34,183.4,34z" />
            </svg>
          </a>
        </div>

        {/* Sidebar Nav Items */}
        <div className="px-2 py-3 border-b border-neutral-800">
          <SidebarItem icon={Home} label="Home" active />
          <SidebarItem icon={Compass} label="Explore" />
          <SidebarItem icon={PlaySquare} label="Subscriptions" />
        </div>

        <div className="px-2 py-3 border-b border-neutral-800">
          <h3 className="px-4 text-xs font-semibold text-neutral-400 mb-1">Library</h3>
          <SidebarItem icon={History} label="History" />
          <SidebarItem icon={PlaySquare} label="Your Videos" />
          <SidebarItem icon={Clock} label="Watch Later" />
          <SidebarItem icon={LikeIcon} label="Liked Videos" />
        </div>

        <div className="px-2 py-3 border-b border-neutral-800">
          <h3 className="px-4 text-xs font-semibold text-neutral-400 mb-1">Subscriptions</h3>
          {MOCK_VIDEOS.map(video => (
            <button 
              key={video.id} 
              className="w-full flex items-center gap-4 px-4 py-2 hover:bg-neutral-800 rounded-lg text-sm transition text-left"
              onClick={() => {
                setActiveVideo(video);
                setIsSidebarOpen(false);
              }}
            >
              <img src={video.channelAvatar} className="w-6 h-6 rounded-full object-cover" alt="" />
              <span className="truncate">{video.channelName}</span>
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 ml-auto"></div>
            </button>
          ))}
        </div>

        <div className="px-2 py-3">
          <SidebarItem icon={Settings} label="Settings" />
          <SidebarItem icon={Flag} label="Report History" />
          <SidebarItem icon={HelpCircle} label="Help" />
          <SidebarItem icon={MessageSquarePlus} label="Send Feedback" />
        </div>
      </aside>

      {/* --- MAIN PAGE CONTENT --- */}
      <main className="max-w-[1750px] mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        
        {/* LEFT COLUMN: PLAYER & COMMENTS */}
        <section className="lg:col-span-2 xl:col-span-3 flex flex-col">
          {/* Aspect ratio strictly 16:9 */}
          <div className="w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl relative group border border-neutral-800">
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&enablejsapi=1`}
              title={activeVideo.title}
              className="w-full h-full border-none"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>

          {/* Video Title */}
          <h1 className="text-xl md:text-2xl font-bold text-neutral-50 mt-4 leading-7 line-clamp-2">
            {activeVideo.title}
          </h1>

          {/* Channel Info & Actions Row */}
          <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-neutral-800">
            {/* Channel details */}
            <div className="flex items-center gap-3">
              <img 
                src={activeVideo.channelAvatar} 
                alt={activeVideo.channelName} 
                className="w-10 h-10 rounded-full border border-neutral-800 object-cover cursor-pointer hover:opacity-90 transition"
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-white hover:text-neutral-200 cursor-pointer transition text-sm md:text-base">
                    {activeVideo.channelName}
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 fill-neutral-400 text-[#0f0f0f]" />
                </div>
                <span className="text-xs text-neutral-400">
                  {isSubscribed 
                    ? formatCompact(activeVideo.subscribersCount + 1)
                    : activeVideo.subscribers}
                </span>
              </div>

              {/* Sub buttons */}
              <div className="flex items-center gap-2 ml-4">
                <button className="bg-neutral-800 hover:bg-neutral-700 text-white font-medium text-xs md:text-sm px-4 py-2 rounded-full transition duration-200">
                  Join
                </button>
                <button 
                  onClick={handleSubscribeToggle}
                  className={`font-semibold text-xs md:text-sm px-4 py-2 rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                    isSubscribed 
                      ? "bg-neutral-800 hover:bg-neutral-700 text-neutral-300" 
                      : "bg-[#f1f1f1] hover:bg-[#d9d9d9] text-black"
                  }`}
                >
                  {isSubscribed && <Bell className="w-3.5 h-3.5 fill-current" />}
                  {isSubscribed ? "Subscribed" : "Subscribe"}
                </button>
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {/* Like / Dislike pill */}
              <div className="flex items-center bg-neutral-800/80 rounded-full overflow-hidden border border-neutral-700/30">
                <button 
                  onClick={handleLikeToggle}
                  className={`flex items-center gap-2 px-4 py-2 hover:bg-neutral-700 transition active:bg-neutral-600 ${
                    likedState === 'like' ? "text-blue-400" : "text-white"
                  }`}
                  onMouseEnter={(e) => handleMouseEnter("I like this", e)}
                  onMouseLeave={handleMouseLeave}
                >
                  <ThumbsUp className={`w-4 h-4 ${likedState === 'like' ? 'fill-blue-400' : ''}`} />
                  <span className="text-xs font-semibold">{formatCompact(likesCount)}</span>
                </button>
                <div className="w-[1px] h-5 bg-neutral-700/80"></div>
                <button 
                  onClick={handleDislikeToggle}
                  className={`px-3 py-2 hover:bg-neutral-700 transition active:bg-neutral-600 ${
                    likedState === 'dislike' ? "text-red-400" : "text-white"
                  }`}
                  onMouseEnter={(e) => handleMouseEnter("I dislike this", e)}
                  onMouseLeave={handleMouseLeave}
                >
                  <ThumbsDown className={`w-4 h-4 ${likedState === 'dislike' ? 'fill-red-400' : ''}`} />
                </button>
              </div>

              {/* Action Buttons */}
              <ActionButton 
                icon={Share2} 
                label="Share" 
                onClick={() => {
                  navigator.clipboard.writeText(`https://youtu.be/${activeVideo.id}`);
                  showToast("Link copied to clipboard");
                }}
                tooltipText="Share"
                handleMouseEnter={handleMouseEnter}
                handleMouseLeave={handleMouseLeave}
              />
              <ActionButton 
                icon={Download} 
                label="Download" 
                onClick={() => showToast("Starting download...")} 
                tooltipText="Download"
                handleMouseEnter={handleMouseEnter}
                handleMouseLeave={handleMouseLeave}
              />
              <ActionButton 
                icon={Scissors} 
                label="Clip" 
                onClick={() => showToast("Clip tool opened")} 
                tooltipText="Clip"
                handleMouseEnter={handleMouseEnter}
                handleMouseLeave={handleMouseLeave}
              />
              
              <button 
                className="p-2 bg-neutral-800/80 hover:bg-neutral-700 rounded-full text-white transition active:bg-neutral-600 border border-neutral-700/30 flex-shrink-0"
                onMouseEnter={(e) => handleMouseEnter("More", e)}
                onMouseLeave={handleMouseLeave}
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Description Box */}
          <div 
            onClick={() => !isDescExpanded && setIsDescExpanded(true)}
            className={`mt-4 bg-neutral-800/40 p-4 rounded-2xl transition duration-200 select-none border border-neutral-800/50 ${
              isDescExpanded ? "cursor-default" : "hover:bg-neutral-800/60 cursor-pointer"
            }`}
          >
            <div className="flex items-center gap-3 text-sm font-semibold">
              <span>{activeVideo.views}</span>
              <span>{activeVideo.uploadDate}</span>
              {!isDescExpanded && <span className="text-neutral-400">#RickAstley #NeverGonnaGiveYouUp</span>}
            </div>

            <div className="mt-2 text-sm text-neutral-200 whitespace-pre-wrap leading-relaxed">
              {isDescExpanded 
                ? activeVideo.description 
                : `${activeVideo.description.slice(0, 150)}...`}
            </div>

            <button 
              onClick={(e) => {
                if (isDescExpanded) {
                  e.stopPropagation();
                  setIsDescExpanded(false);
                }
              }}
              className="mt-3 text-sm font-semibold hover:text-neutral-300 transition flex items-center gap-1 focus:outline-none"
            >
              {isDescExpanded ? (
                <>Show less <ChevronUp className="w-4 h-4" /></>
              ) : (
                <>...more</>
              )}
            </button>
          </div>

          {/* --- COMMENTS SECTION --- */}
          <div className="mt-6">
            <div className="flex items-center gap-8 mb-6">
              <h2 className="text-xl font-bold">{commentList.length} Comments</h2>
              
              <div className="relative">
                <button 
                  onClick={() => setShowSortDropdown(!showSortDropdown)}
                  className="flex items-center gap-2 hover:bg-neutral-800 px-3 py-1.5 rounded-full transition text-sm font-medium"
                >
                  <span>Sort by</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {showSortDropdown && (
                  <div className="absolute top-10 left-0 bg-[#212121] border border-neutral-800 rounded-xl py-2 w-40 shadow-2xl z-20">
                    <button 
                      onClick={() => {
                        setSortBy("Top");
                        setShowSortDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-neutral-800 text-sm font-medium transition"
                    >
                      Top comments
                    </button>
                    <button 
                      onClick={() => {
                        setSortBy("Newest");
                        setShowSortDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-neutral-800 text-sm font-medium transition"
                    >
                      Newest first
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Add Comment input */}
            <form onSubmit={handleAddComment} className="flex gap-4 items-start mb-8 group">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces" 
                alt="CurrentUser Avatar" 
                className="w-10 h-10 rounded-full border border-neutral-800 object-cover"
              />
              <div className="flex-1">
                <input 
                  type="text" 
                  placeholder="Add a public comment..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  onFocus={() => setIsCommentFocused(true)}
                  className="w-full bg-transparent border-b border-neutral-700 py-2 text-sm focus:outline-none focus:border-white transition-colors"
                />
                
                {isCommentFocused && (
                  <div className="flex justify-end gap-2 mt-3 animate-fade-in">
                    <button 
                      type="button" 
                      onClick={() => {
                        setIsCommentFocused(false);
                        setCommentInput("");
                      }}
                      className="text-white hover:bg-neutral-800 px-4 py-2 rounded-full text-sm font-medium transition"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      disabled={!commentInput.trim()}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition duration-200 ${
                        commentInput.trim() 
                          ? "bg-blue-500 text-black hover:bg-blue-400" 
                          : "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                      }`}
                    >
                      Comment
                    </button>
                  </div>
                )}
              </div>
            </form>

            {/* List of comments */}
            <div className="space-y-6">
              {sortedComments.map((comment) => (
                <div key={comment.id} className="flex gap-4 items-start group/comment">
                  <img 
                    src={comment.avatar} 
                    alt={comment.author} 
                    className="w-10 h-10 rounded-full border border-neutral-800 object-cover cursor-pointer hover:opacity-90 transition"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-white cursor-pointer hover:text-neutral-200 transition">
                        @{comment.author}
                      </span>
                      <span className="text-neutral-400">{comment.timestamp}</span>
                    </div>

                    <p className="text-sm text-neutral-100 mt-1.5 leading-relaxed">
                      {comment.content}
                    </p>

                    {/* Actions row */}
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={() => handleLikeComment(comment.id)}
                          className="p-1.5 hover:bg-neutral-800 rounded-full transition active:bg-neutral-700 text-neutral-300 hover:text-white"
                        >
                          <ThumbsUp className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs text-neutral-400">{comment.likes}</span>
                      </div>
                      
                      <button className="p-1.5 hover:bg-neutral-800 rounded-full transition active:bg-neutral-700 text-neutral-300 hover:text-white">
                        <ThumbsDown className="w-3.5 h-3.5" />
                      </button>

                      <button className="text-xs font-semibold hover:bg-neutral-800 px-3 py-1.5 rounded-full transition">
                        Reply
                      </button>
                    </div>

                    {/* Nested replies */}
                    {comment.replies && comment.replies.length > 0 && (
                      <div className="mt-4 space-y-4 border-l border-neutral-800 pl-4">
                        {comment.replies.map(reply => (
                          <div key={reply.id} className="flex gap-3 items-start">
                            <img src={reply.avatar} alt={reply.author} className="w-7 h-7 rounded-full object-cover" />
                            <div>
                              <div className="flex items-center gap-2 text-xs">
                                <span className="font-semibold text-white">@{reply.author}</span>
                                <span className="text-neutral-400">{reply.timestamp}</span>
                              </div>
                              <p className="text-sm text-neutral-100 mt-1 leading-relaxed">{reply.content}</p>
                              
                              <div className="flex items-center gap-4 mt-1">
                                <div className="flex items-center gap-1">
                                  <button className="p-1.5 hover:bg-neutral-800 rounded-full transition text-neutral-300 hover:text-white">
                                    <ThumbsUp className="w-3 h-3" />
                                  </button>
                                  <span className="text-xs text-neutral-400">{reply.likes}</span>
                                </div>
                                <button className="p-1.5 hover:bg-neutral-800 rounded-full transition text-neutral-300 hover:text-white">
                                  <ThumbsDown className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: RECOMMENDED SIDEBAR */}
        <section className="lg:col-span-1 xl:col-span-1">
          {/* Pills filter container */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 -mx-1 px-1 sticky top-14 bg-[#0f0f0f] z-30 py-1">
            {FILTER_CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex-shrink-0 select-none ${
                  activeFilter === category 
                    ? "bg-[#f1f1f1] text-[#0f0f0f]" 
                    : "bg-[#272727] text-white hover:bg-[#3f3f3f]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* List of recommended video cards */}
          <div className="space-y-3 mt-2">
            {filteredVideos.map((video) => (
              <div 
                key={video.id} 
                onClick={() => setActiveVideo(video)}
                className={`flex gap-3 cursor-pointer group p-1.5 rounded-xl transition duration-200 hover:bg-neutral-800/40 ${
                  activeVideo.id === video.id ? "bg-neutral-800/20 border border-neutral-800/40" : ""
                }`}
              >
                {/* 16:9 Thumbnail image with duration overlay */}
                <div className="w-36 md:w-40 aspect-video rounded-lg overflow-hidden relative flex-shrink-0 bg-neutral-900 shadow border border-neutral-800/30">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title} 
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-300"
                  />
                  <span className="absolute bottom-1 right-1 bg-black/85 text-[10px] font-bold px-1.5 py-0.5 rounded text-white tracking-wider">
                    {video.duration}
                  </span>
                </div>

                {/* Video text info */}
                <div className="flex-1 min-w-0 flex flex-col justify-start">
                  <h3 className="text-sm font-semibold text-neutral-100 group-hover:text-white line-clamp-2 leading-tight transition-colors">
                    {video.title}
                  </h3>
                  <div className="mt-1 flex flex-col gap-0.5">
                    <span className="text-xs text-neutral-400 hover:text-neutral-200 transition truncate flex items-center gap-1">
                      {video.channelName}
                      <CheckCircle2 className="w-3 h-3 fill-neutral-400 text-[#0f0f0f]" />
                    </span>
                    <span className="text-[11px] text-neutral-400 truncate">
                      {formatCompact(video.viewsCount)} views • {video.uploadDate}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredVideos.length === 0 && (
              <div className="text-center py-8 text-neutral-500 text-sm">
                No recommended videos match your search or filter.
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

// Helper components
function ActionButton({ icon: Icon, label, onClick, tooltipText, handleMouseEnter, handleMouseLeave }) {
  return (
    <button 
      onClick={onClick}
      className="flex items-center gap-2 bg-neutral-800/80 hover:bg-neutral-700 text-white font-medium text-xs md:text-sm px-4 py-2 rounded-full transition active:bg-neutral-600 border border-neutral-700/30 flex-shrink-0"
      onMouseEnter={(e) => handleMouseEnter(tooltipText, e)}
      onMouseLeave={handleMouseLeave}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
}

function SidebarItem({ icon: Icon, label, active }) {
  return (
    <button 
      className={`w-full flex items-center gap-4 px-4 py-2.5 rounded-xl text-sm font-medium transition duration-200 text-left ${
        active 
          ? "bg-[#272727] text-white" 
          : "text-neutral-200 hover:bg-neutral-800"
      }`}
    >
      <Icon className={`w-5 h-5 ${active ? "text-white" : "text-neutral-400"}`} />
      <span>{label}</span>
    </button>
  );
}
