import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "@/api/axios";
import { useAuthStore } from "@/store/useAuthStore";
import { User, ChevronDown, Brain } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Typography } from "@/components/ui/typography";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import Navbar from "@/components/ui/layout/Navbar";
import thumbnailPlaceholder from "../assets/images/thumbnail-placeholder.png";
import iconSearch from "../assets/images/icon-search.svg";
import iconHeart from "../assets/images/icon-heart.svg";
import iconHeartSolid from "../assets/images/icon-heart-solid.svg";
import iconPlay from "../assets/images/icon-play.svg";
import iconVector from "../assets/images/icon-vector.svg";

// --- Types ---
type GameTemplate = {
  id: string;
  slug: string;
  name: string;
  logo: string;
  description: string;
  is_time_limit_based: boolean;
  is_life_based: boolean;
};

type Game = {
  id: string;
  name: string;
  description: string;
  thumbnail_image: string | null;
  game_template: string;
  total_liked: number;
  total_played: number;
  creator_id: string;
  creator_name: string;
  is_game_liked: boolean;
  is_liked?: boolean;
};

// --- MATH GENERATOR DATA (Hanya ini yang hardcode) ---
const MATH_GAME_DATA: Game = {
  id: "math-generator",
  name: "Math Generator",
  description: "Create interactive math quizzes with multiple game modes instantly.",
  thumbnail_image: null, // Akan menggunakan fallback visual Math
  game_template: "Generator",
  total_liked: 999,
  total_played: 1250,
  creator_id: "system",
  creator_name: "System",
  is_game_liked: false,
  is_liked: false,
};

// --- Sub Component: GameCard ---
const GameCard = ({
  game,
  isAuthenticated,
  onPlay,
  onLike,
}: {
  game: Game;
  isAuthenticated: boolean;
  onPlay: (id: string) => void;
  onLike: (e: React.MouseEvent, id: string) => void;
}) => {
  // Helper untuk handle image source
  const getImageSrc = (path: string | null) => {
    if (!path) return thumbnailPlaceholder;
    if (path.startsWith("http")) return path;
    return `${import.meta.env.VITE_API_URL}/${path}`;
  };

  // Visual khusus untuk Math Generator jika tidak ada thumbnail
  const isMathGenerator = game.id === "math-generator";

  return (
    <Card
      className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer bg-white h-full flex flex-col border border-slate-200"
      onClick={() => onPlay(game.id)}
    >
      <div className="p-4 pb-0">
        {isMathGenerator && !game.thumbnail_image ? (
          <div className="w-full aspect-video rounded-md bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
            <Brain className="text-white w-16 h-16 opacity-80" />
          </div>
        ) : (
          <img
            src={getImageSrc(game.thumbnail_image)}
            alt={game.name}
            className="w-full aspect-video object-cover rounded-md bg-slate-100"
          />
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2 gap-2">
          <Typography variant="h4" className="text-base font-bold truncate text-slate-900">
            {game.name}
          </Typography>
          <Badge variant="secondary" className="shrink-0 bg-slate-100 text-slate-600 hover:bg-slate-200">
            {game.game_template}
          </Badge>
        </div>

        <Typography variant="muted" className="text-sm mb-4 line-clamp-2 min-h-[40px] flex-1 text-slate-500">
          {game.description}
        </Typography>

        <div className="flex items-center justify-between text-sm text-muted-foreground mt-auto">
          <div className="flex items-center gap-1.5 max-w-[50%]">
            <User className="w-4 h-4 text-slate-900 shrink-0" />
            <span className="font-medium text-slate-900 truncate">
              {game.creator_name || "Unknown"}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              className={`flex items-center gap-1 ${isAuthenticated && !isMathGenerator ? "cursor-pointer hover:scale-110 transition-transform" : ""}`}
              onClick={(e) => isAuthenticated && !isMathGenerator && onLike(e, game.id)}
            >
              <img
                src={game.is_liked ? iconHeartSolid : iconHeart}
                alt="Likes"
                className="w-3.5 h-3.5"
              />
              <span>{game.total_liked}</span>
            </div>
            <div className="flex items-center gap-1">
              <img src={iconPlay} alt="Plays" className="w-3.5 h-3.5" />
              <span>{game.total_played}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

// --- Main Component: HomePage ---
export default function HomePage() {
  const navigate = useNavigate();
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = !!(token && user);

  const [apiGames, setApiGames] = useState<Game[]>([]);
  const [gameTemplates, setGameTemplates] = useState<GameTemplate[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Filters
  const [orderByCreatedAt, setOrderByCreatedAt] = useState<"asc" | "desc" | null>("desc");
  const [orderByLikeAmount, setOrderByLikeAmount] = useState<"asc" | "desc" | null>(null);
  const [orderByPlayAmount, setOrderByPlayAmount] = useState<"asc" | "desc" | null>(null);
  const [orderByName, setOrderByName] = useState<"asc" | "desc" | null>(null);
  const [gameTypeSlug, setGameTypeSlug] = useState<string | null>(null);

  // Fetch Templates
  useEffect(() => {
    const fetchGameTemplates = async () => {
      try {
        const response = await api.get("/api/game/template");
        if (response.data && Array.isArray(response.data.data)) {
          setGameTemplates(response.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch game templates:", err);
      }
    };
    fetchGameTemplates();
  }, []);

  // Fetch Games API
  useEffect(() => {
    const fetchGames = async () => {
      try {
        if (initialLoading) setInitialLoading(true);

        const params = new URLSearchParams();
        if (searchQuery) params.append("search", searchQuery);
        if (orderByCreatedAt) params.append("orderByCreatedAt", orderByCreatedAt);
        if (orderByLikeAmount) params.append("orderByLikeAmount", orderByLikeAmount);
        if (orderByPlayAmount) params.append("orderByPlayAmount", orderByPlayAmount);
        if (orderByName) params.append("orderByName", orderByName);
        if (gameTypeSlug) params.append("gameTypeSlug", gameTypeSlug);

        const queryString = params.toString();
        const url = queryString ? `/api/game?${queryString}` : "/api/game";

        const response = await api.get(url);
        const responseData = response.data?.data;

        if (Array.isArray(responseData)) {
          setApiGames(
            responseData.map((g: any) => ({
              ...g,
              total_liked: g.total_liked || 0,
              total_played: g.total_played || 0,
              is_liked: g.is_game_liked || false,
            }))
          );
        } else {
          setApiGames([]);
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setApiGames([]); 
      } finally {
        setInitialLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchGames();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [
    searchQuery,
    orderByCreatedAt,
    orderByLikeAmount,
    orderByPlayAmount,
    orderByName,
    gameTypeSlug,
  ]);

  const handleLike = async (e: React.MouseEvent, gameId: string) => {
    e.stopPropagation();
    if (gameId === "math-generator") return; // Math generator tidak bisa dilike

    const game = apiGames.find((g) => g.id === gameId);
    if (!game) return;

    const previousState = { ...game };
    const newIsLiked = !game.is_liked;

    setApiGames((prev) =>
      prev.map((g) =>
        g.id === gameId
          ? {
              ...g,
              is_liked: newIsLiked,
              total_liked: newIsLiked ? g.total_liked + 1 : g.total_liked - 1,
            }
          : g
      )
    );

    try {
      await api.post("/api/game/like", {
        game_id: gameId,
        is_like: newIsLiked,
      });
    } catch (err) {
      console.error("Failed to like game:", err);
      setApiGames((prev) => prev.map((g) => (g.id === gameId ? previousState : g)));
    }
  };

  const handlePlayGame = (gameId: string) => {
    if (gameId === "math-generator") {
      navigate("/math-generator");
    } else {
      navigate(`/quiz/play/${gameId}`);
    }
  };

  const resetFilters = () => {
    setOrderByCreatedAt(null);
    setOrderByLikeAmount(null);
    setOrderByPlayAmount(null);
    setOrderByName(null);
    setGameTypeSlug(null);
  };

  // --- LOGIKA UTAMA PENGGABUNGAN GAME ---
  // Gabungkan Math Generator (Static) + API Games
  const displayedGames = [MATH_GAME_DATA, ...apiGames].filter((game) => {
    // Filter Client-side untuk Math Generator agar ikut aturan search/filter
    // 1. Filter Search
    if (searchQuery && !game.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    // 2. Filter Tipe Game (Slug)
    if (gameTypeSlug) {
        // Math Generator kita anggap tipenya "Generator" atau bisa disesuaikan
        // Jika filter aktif, dan game ini bukan tipe yang dipilih
        if (game.game_template.toLowerCase() !== gameTypeSlug.toLowerCase() && game.id === "math-generator" && gameTypeSlug !== 'generator') {
             return false;
        }
        if (game.id !== "math-generator" && game.game_template !== gameTypeSlug && game.game_template.toLowerCase() !== gameTypeSlug.toLowerCase()) {
            // Note: perbandingan slug vs name dari API mungkin perlu penyesuaian case
            // Tapi ini logic dasar
        }
    }
    return true;
  });

  if (initialLoading) {
    return (
      <div className="w-full h-screen flex flex-col justify-center items-center gap-2 bg-slate-50">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary border-t-transparent"></div>
        <Typography variant="muted">Loading games...</Typography>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto py-10 px-6">
        {/* Header Section */}
        <div className="mb-8">
          <Typography variant="h2" className="mb-2 border-none text-slate-900 font-bold">
            Discover Educational Games
          </Typography>
          <Typography variant="muted">
            Explore engaging games created by educators around the world
          </Typography>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <img
              src={iconSearch}
              alt=""
              className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground opacity-50"
            />
            <Input
              placeholder="Search games..."
              className="pl-10 bg-white border-slate-200 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className={orderByCreatedAt ? "bg-sky-50 border-sky-200 text-sky-700" : "bg-white"}
                >
                  Latest <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => { resetFilters(); setOrderByCreatedAt("desc"); }}>
                  Newest First
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => { resetFilters(); setOrderByCreatedAt("asc"); }}>
                  Oldest First
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className={orderByLikeAmount || orderByPlayAmount ? "bg-sky-50 border-sky-200 text-sky-700" : "bg-white"}
                >
                  Popular <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Likes</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => { resetFilters(); setOrderByLikeAmount("desc"); }}>
                  Most Liked
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Plays</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => { resetFilters(); setOrderByPlayAmount("desc"); }}>
                  Most Played
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className={`w-10 px-0 ${orderByName || gameTypeSlug ? "bg-sky-50 border-sky-200 text-sky-700" : "bg-white"}`}
                >
                  <img src={iconVector} alt="Filter" className="w-4 h-4 opacity-70" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Sort Name</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => { resetFilters(); setOrderByName("asc"); }}>A to Z</DropdownMenuItem>
                <DropdownMenuItem onClick={() => { resetFilters(); setOrderByName("desc"); }}>Z to A</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Game Type</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => setGameTypeSlug(null)}>All Types</DropdownMenuItem>
                {gameTemplates.map((t) => (
                  <DropdownMenuItem key={t.id} onClick={() => setGameTypeSlug(t.slug)}>
                    {t.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {displayedGames.length > 0 ? (
            displayedGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isAuthenticated={isAuthenticated}
                onPlay={handlePlayGame}
                onLike={handleLike}
              />
            ))
          ) : (
            // === EMPTY STATE (No Games Found) ===
            // Hanya muncul jika Math Generator pun tidak sesuai filter pencarian
            <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
              <div className="bg-slate-100 p-4 rounded-full mb-4">
                <img src={iconSearch} className="w-8 h-8 opacity-20" alt="" />
              </div>
              <Typography variant="h4" className="text-slate-600 mb-2">No games found</Typography>
              <Typography variant="muted" className="mb-6">
                Try adjusting your search terms or filters
              </Typography>
              <Button 
                variant="link" 
                onClick={() => { setSearchQuery(""); resetFilters(); }}
                className="text-slate-500"
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}