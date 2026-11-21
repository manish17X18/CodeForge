import { useEffect, useState, useRef } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast';
import { NavLink } from 'react-router-dom';
import { useSearchParams } from 'react-router-dom';

type Question = {
  _id: string,
  problemNumber: number;
  title: string;
  score: number;
  description: string;
  testCases: {
    input: string;
    expectedOutput: string;
  }[];
  tags: string[];
  solution: string;
  difficuilty?: "easy" | "medium" | "hard" | null | undefined;
}
type ProblemSetApiResponse = {
  success: boolean;
  message: string;
  allProblems: Question[];
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
};

const Homepage = () => {

  const [problemSet, setProblemSet] = useState<Question[]>([]);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [loading, setLoading] = useState(false);
  const [search,setSearch]=useSearchParams();
  let question=search.get('question')?.toLowerCase()?.trim()||"";

  const observerTarget = useRef<HTMLDivElement | null>(null);
  const loadingRef = useRef(false);
  async function getProblemSet() {
    if (loadingRef.current) return;
    try {
      loadingRef.current = true
      setLoading(true)
      const response = await axios.get<ProblemSetApiResponse>(`https://mini-leetcode-91v0.onrender.com/api/v1/problem-set?page=${page}&limit=20`);
      setProblemSet((prev) => [
        ...prev,
        ...response?.data?.allProblems
      ])
      setHasNextPage(response.data.hasNextPage);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error?.response?.data?.message)
      }
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }

  useEffect(() => {
    getProblemSet();
  }, [page])
  useEffect(() => {
    const target = observerTarget.current;
    if (!target || problemSet.length === 0) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !loadingRef.current) {
          setPage(page => page + 1)
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(target)
    return () => observer.disconnect();
  }, [hasNextPage, problemSet.length])

  function searchQuestion(e:React.ChangeEvent<HTMLInputElement>){
    const value=e.target.value.toLowerCase().trim();

    if(value){
      setSearch({question:value})
    }
    else {
      setSearch({})
    }
  }

  
    
  const filteredProblems=problemSet.filter((problem)=>problem.title.toLowerCase().includes(question))
  

  return (
    <div className="min-h-screen bg-richblack-900 text-white">
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 overflow-hidden rounded-2xl border border-white/10 bg-richblack-800">
          <div className="border-b border-white/10 px-5 py-6 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-sm font-medium text-violet-400">CodeForge</p>
                <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Problem Set
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-richblack-300">
                  Practice DSA problems, improve your problem-solving skills, and keep building your streak.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-richblack-900 px-4 py-3">
                <p className="text-xs font-medium uppercase tracking-wider text-richblack-400">
                  Problems
                </p>
                <p className="mt-1 text-xl font-bold text-white">{problemSet.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="hidden w-full max-w-md px-6 md:block mb-8 mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search problems..."
              onChange={searchQuestion}
              className="w-full rounded-xl border border-white/10 bg-richblack-800/80 px-4 py-2.5 pr-10 text-sm text-white outline-none transition-all placeholder:text-richblack-500 hover:border-white/20 focus:border-violet-500/70 focus:bg-richblack-800 focus:ring-2 focus:ring-violet-500/10"
            />

            <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-white/10 bg-richblack-900 px-1.5 py-0.5 text-[11px] font-medium text-richblack-400">
              /
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-richblack-800 shadow-2xl shadow-black/20">
          <div className="hidden grid-cols-[80px_minmax(0,1fr)_120px_90px] gap-4 border-b border-white/10 bg-richblack-850 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-richblack-400 sm:grid">
            <span>#</span>
            <span>Problem</span>
            <span>Difficulty</span>
            <span>Score</span>
          </div>

          <div className="divide-y divide-white/5">
            {filteredProblems?.map((problem: Question) => (
              <NavLink key={problem._id} to={`/problem/${problem.title.replaceAll(' ', '-')}`} state={{ state: { problemInfo: problem } }}>
                <div
                  className="group px-5 py-4 transition-colors duration-200 hover:bg-white/[0.03] sm:grid sm:grid-cols-[80px_minmax(0,1fr)_120px_90px] sm:items-center sm:gap-4 hover:cursor-pointer"
                >
                  <div className="mb-3 flex items-center justify-between sm:mb-0">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-richblack-900 text-sm font-semibold text-richblack-300">
                      {problem.problemNumber}
                    </span>

                    <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300 sm:hidden">
                      {problem.score} pts
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-semibold text-white transition-colors group-hover:text-violet-300 sm:text-base">
                      {problem.title}
                    </h2>


                  </div>

                  <div className="mt-3 sm:mt-0">
                    <span
                      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold capitalize ${problem.difficuilty === "easy"
                        ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                        : problem.difficuilty === "medium"
                          ? "border-amber-400/20 bg-amber-400/10 text-amber-300"
                          : "border-red-400/20 bg-red-400/10 text-red-300"
                        }`}
                    >
                      {problem.difficuilty}
                    </span>
                  </div>

                  <div className="hidden text-sm font-semibold text-richblack-200 sm:block">
                    {problem.score} pts
                  </div>

                </div>
              </NavLink>
            ))}

          </div>
          <div ref={observerTarget} className="h-10 w-full" />
          {loading && (
            <p className="py-4 text-center text-sm text-richblack-400">
              Loading more problems...
            </p>
          )}
        </div>
      </main>
    </div>
  )
}

export default Homepage
