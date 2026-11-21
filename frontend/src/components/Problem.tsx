import { useSelector } from 'react-redux';
import { useLocation, Navigate } from 'react-router-dom'
import type { RootState } from '../store/store';
import PlayGround from './PlayGround';

type Question = {
  _id: string;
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
};


const Problem = () => {
  const { user,token } = useSelector((state: RootState) => state.auth)
  const isAuthenticated=!!user && !!token;
  const location = useLocation();
  const problemInfo: Question = location.state.state.problemInfo
  if (!problemInfo) {
    return <Navigate to="/home" replace />;
  }
  return (
    <div className="h-[calc(100vh-4rem)] w-full overflow-hidden bg-slate-950 text-slate-100">

      <div className="flex h-full w-full divide-x divide-slate-800">

        {/* problem area */}
        <div className="h-full w-1/2 overflow-y-auto bg-slate-900/40 [scrollbar-width:thin] [scrollbar-color:theme(colors.slate.700)_transparent]">

          <div className="mx-auto max-w-4xl p-6 lg:p-8 space-y-8">

            {/* title */}
            <div className="space-y-4 border-b border-slate-800/80 pb-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-xs font-medium text-slate-400 shadow-sm">
                  Problem {problemInfo.problemNumber}
                </span>
                <span className="text-slate-600">•</span>

                {/* Difficulty */}
                <span
                  className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold capitalize tracking-wide shadow-sm ${problemInfo.difficuilty === "easy"
                      ? "border border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                      : problemInfo.difficuilty === "medium"
                        ? "border border-amber-500/20 bg-amber-500/10 text-amber-400"
                        : "border border-rose-500/20 bg-rose-500/10 text-rose-400"
                    }`}
                >
                  {problemInfo.difficuilty}
                </span>

                <span className="text-slate-600">•</span>

                <span className="inline-flex items-center rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-xs font-medium text-slate-400 shadow-sm">
                  {problemInfo.score} points
                </span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-white lg:text-3xl">
                {problemInfo.title}
              </h1>
            </div>

            {/* Description */}
            <section className="space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                Description
              </h2>
              <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-5 shadow-sm">
                <p className="text-sm leading-7 text-slate-300 sm:text-[15px]">
                  {problemInfo.description}
                </p>
              </div>
            </section>

            {/* Test Cases */}
            <section className="space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                Examples
              </h2>
              <div className="space-y-4">
                {problemInfo.testCases.map((testCase, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-5 shadow-sm transition hover:border-slate-700/80"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="inline-flex items-center rounded-md border border-violet-500/20 bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-violet-400">
                        Example {index + 1}
                      </span>
                    </div>

                    <div className="space-y-3.5">
                      <div>
                        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Input
                        </p>
                        <pre className="whitespace-pre-wrap rounded-lg border border-slate-800/90 bg-slate-900/90 p-3.5 font-mono text-xs sm:text-sm leading-6 text-slate-200 select-text">
                          {testCase.input}
                        </pre>
                      </div>

                      <div>
                        <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Expected Output
                        </p>
                        <pre className="whitespace-pre-wrap rounded-lg border border-slate-800/90 bg-slate-900/90 p-3.5 font-mono text-xs sm:text-sm leading-6 text-slate-200 select-text">
                          {testCase.expectedOutput}
                        </pre>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>


            {/*tags*/}
            <section className="space-y-3 bg-slate-950 py-4 px-5 rounded-lg border border-slate-800/80 shadow-sm flex flex-col justify-center
            ">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                Topics
              </h2>
              <div className="flex flex-wrap gap-2">
                {problemInfo.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center rounded-lg border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 transition hover:border-blue-500/40 hover:bg-blue-500/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            {/* solution */}
            {/* {
              isAuthenticated ? (
                <section className="space-y-3">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                    Solution
                  </h2>
                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-5 shadow-sm">
                    <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900/90 p-4 font-mono text-xs sm:text-sm leading-6 text-slate-200">
                      {problemInfo.solution}
                    </pre>
                  </div>
                </section>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-800 bg-slate-950/40 p-6 text-center shadow-sm">
                  <p className="text-sm font-medium text-slate-400">
                    Login to view the solution
                  </p>
                </div>
              )
            } */}
          </div>
        </div>


        {/* code editor */}
        <div className="h-full w-1/2 overflow-y-auto bg-slate-950 [scrollbar-width:thin] [scrollbar-color:theme(colors.slate.700)_transparent]">
          <div className="p-4 lg:p-6">
            <PlayGround testInput={problemInfo.testCases??[]}/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Problem
