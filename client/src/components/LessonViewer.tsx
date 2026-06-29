import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { BunnyVideoPlayer } from "./BunnyVideoPlayer";
import { X, Play, RotateCcw, CheckCircle2, XCircle, Eye } from "lucide-react";
import { toast } from "sonner";

interface LessonViewerProps {
  lessonId: number;
  onClose: () => void;
}

type Difficulty = "easy" | "medium" | "challenging";

interface Exercise {
  id: number;
  lessonId: number;
  difficulty: string;
  question: string;
  correctAnswer: string;
  solutionVideoId: string | null;
  orderIndex: number;
  options: string | null;
  imageUrl: string | null;
}

interface QuestionState {
  answer: string;
  solutionWatched: boolean;
}

export function LessonViewer({ lessonId, onClose }: LessonViewerProps) {
  const [currentLevel, setCurrentLevel] = useState<Difficulty>("easy");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questionStates, setQuestionStates] = useState<Record<number, QuestionState>>({});
  const [showResults, setShowResults] = useState(false);
  const [showSolutionVideo, setShowSolutionVideo] = useState(false);
  const [levelResults, setLevelResults] = useState<{
    easy?: { score: number; total: number; passed: boolean };
    medium?: { score: number; total: number; passed: boolean };
    challenging?: { score: number; total: number; passed: boolean };
  }>({});


  const { data: lesson, isLoading: lessonLoading } = trpc.lessons.getById.useQuery({ lessonId });
  const { data: allExercises = [] } = trpc.lessons.getExercises.useQuery({ lessonId });
  const { data: progress } = trpc.progress.getLessonProgress.useQuery({ lessonId });
  
  const updateProgress = trpc.progress.updateProgress.useMutation({
    onSuccess: () => {
      toast.success("Progress saved!");
    },
  });

  // Filter exercises by current level
  const exercises = allExercises?.filter(ex => ex.difficulty?.toLowerCase() === currentLevel) || [];
  const currentExercise = exercises[currentQuestionIndex];

  // Check if level is unlocked
  const isEasyUnlocked = true;
  const isMediumUnlocked = progress?.easyCompleted === 1 || levelResults.easy?.passed;
  const isChallengingUnlocked = progress?.mediumCompleted === 1 || levelResults.medium?.passed;

  const isLevelUnlocked = (level: Difficulty) => {
    if (level === "easy") return isEasyUnlocked;
    if (level === "medium") return isMediumUnlocked;
    if (level === "challenging") return isChallengingUnlocked;
    return false;
  };

  // Initialize question states
  useEffect(() => {
    const initialStates: Record<number, QuestionState> = {};
    exercises.forEach(ex => {
      initialStates[ex.id] = { answer: "", solutionWatched: false };
    });
    setQuestionStates(initialStates);
    setCurrentQuestionIndex(0);
    setShowResults(false);
    setShowSolutionVideo(false);
  }, [currentLevel, exercises.length]);

  const handleAnswerChange = (value: string) => {
    if (!currentExercise) return;
    setQuestionStates(prev => ({
      ...prev,
      [currentExercise.id]: {
        ...prev[currentExercise.id],
        answer: value,
      },
    }));
  };

  const handleWatchSolution = () => {
    if (!currentExercise) return;
    setQuestionStates(prev => ({
      ...prev,
      [currentExercise.id]: {
        ...prev[currentExercise.id],
        solutionWatched: true,
      },
    }));
    setShowSolutionVideo(true);
    toast.warning("This question will not count toward your final score");
  };

  const handleNext = () => {
    if (currentQuestionIndex < exercises.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setShowSolutionVideo(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setShowSolutionVideo(false);
    }
  };

  const handleSubmit = () => {
    // Calculate score
    let correctCount = 0;
    let solutionsWatchedCount = 0;

    exercises.forEach(ex => {
      const state = questionStates[ex.id];
      if (state.solutionWatched) {
        solutionsWatchedCount++;
      } else if (state.answer === ex.correctAnswer) {
        correctCount++;
      }
    });

    const passed = correctCount >= 8;
    
    setLevelResults(prev => ({
      ...prev,
      [currentLevel]: {
        score: correctCount,
        total: 10,
        passed,
      },
    }));

    // Save to database
    const updateData: any = {
      lessonId,
      [`${currentLevel}Score`]: correctCount,
      [`${currentLevel}Total`]: 10,
      [`${currentLevel}Completed`]: passed ? 1 : 0,
    };

    // If challenging level passed, mark entire lesson as completed
    if (currentLevel === "challenging" && passed) {
      updateData.completed = 1;
      updateData.completedAt = new Date();
    }

    updateProgress.mutate(updateData);

    setShowResults(true);
  };

  const handleRestart = () => {
    const initialStates: Record<number, QuestionState> = {};
    exercises.forEach(ex => {
      initialStates[ex.id] = { answer: "", solutionWatched: false };
    });
    setQuestionStates(initialStates);
    setCurrentQuestionIndex(0);
    setShowResults(false);
    setShowSolutionVideo(false);
  };

  const handleChangeLevel = (level: Difficulty) => {
    if (!isLevelUnlocked(level)) {
      toast.error(`Complete ${level === "medium" ? "Easy" : "Medium"} level first!`);
      return;
    }
    setCurrentLevel(level);
  };

  // Check if all questions are answered
  const allQuestionsAnswered = exercises.every(ex => questionStates[ex.id]?.answer !== "");

  if (!lesson) {
    return <div>Loading lesson...</div>;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b p-6 flex items-center justify-between z-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{lesson.title}</h2>
            <p className="text-sm text-gray-600">{lesson.description}</p>
          </div>
          <Button variant="ghost" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Video Player */}
          {!showSolutionVideo && (
            <Card>
              <CardHeader>
                <CardTitle>Lesson Video</CardTitle>
              </CardHeader>
              <CardContent>
                <BunnyVideoPlayer videoId={lesson.videoId} />
              </CardContent>
            </Card>
          )}

          {/* Solution Video */}
          {showSolutionVideo && currentExercise?.solutionVideoId && (
            <Card className="border-orange-300 bg-orange-50">
              <CardHeader>
                <CardTitle className="text-orange-900">Solution Video</CardTitle>
                <CardDescription className="text-orange-700">
                  ⚠️ This question will not count toward your final score
                </CardDescription>
              </CardHeader>
              <CardContent>
                <BunnyVideoPlayer videoId={currentExercise.solutionVideoId} />
                <Button
                  onClick={() => setShowSolutionVideo(false)}
                  className="mt-4"
                  variant="outline"
                >
                  Back to Question
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Level Selector */}
          <Card>
            <CardHeader>
              <CardTitle>Exercise Levels</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                {(["easy", "medium", "challenging"] as Difficulty[]).map(level => {
                  const unlocked = isLevelUnlocked(level);
                  const result = levelResults[level];
                  const dbResult = progress?.[`${level}Completed`] === 1;
                  
                  return (
                    <Button
                      key={level}
                      variant={currentLevel === level ? "default" : "outline"}
                      onClick={() => handleChangeLevel(level)}
                      disabled={!unlocked}
                      className={`relative ${
                        dbResult || result?.passed ? "border-green-500 bg-green-50" : ""
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <span className="font-semibold capitalize">{level}</span>
                        {(dbResult || result?.passed) && (
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                        )}
                        {!unlocked && (
                          <span className="text-xs text-gray-500">🔒 Locked</span>
                        )}
                        {result && (
                          <span className="text-xs">
                            {result.score}/{result.total}
                          </span>
                        )}
                      </div>
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Results Screen */}
          {showResults && levelResults[currentLevel] && (
            <Card className={levelResults[currentLevel]!.passed ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {levelResults[currentLevel]!.passed ? (
                    <>
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                      <span className="text-green-900">Congratulations! You Passed!</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-6 h-6 text-red-600" />
                      <span className="text-red-900">Keep Trying!</span>
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-lg">
                  <p>
                    You watched <strong>{exercises.filter(ex => questionStates[ex.id]?.solutionWatched).length}</strong> solutions
                  </p>
                  <p>
                    You got <strong>{levelResults[currentLevel]!.score}</strong> correct
                  </p>
                  <p className="text-2xl font-bold mt-2">
                    Your score: {levelResults[currentLevel]!.score}/{levelResults[currentLevel]!.total}
                  </p>
                </div>
                <div className="flex gap-4">
                  <Button onClick={handleRestart} variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Restart {currentLevel.charAt(0).toUpperCase() + currentLevel.slice(1)}
                  </Button>
                  {levelResults[currentLevel]!.passed && currentLevel !== "challenging" && (
                    <Button onClick={() => handleChangeLevel(currentLevel === "easy" ? "medium" : "challenging")}>
                      Next Level: {currentLevel === "easy" ? "Medium" : "Challenging"}
                    </Button>
                  )}
                  {levelResults[currentLevel]!.passed && currentLevel === "challenging" && (
                    <Button onClick={onClose} className="bg-green-600 hover:bg-green-700">
                      Complete Lesson
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Exercise Interface */}
          {!showResults && exercises.length > 0 && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>
                      Question {currentQuestionIndex + 1} of {exercises.length}
                    </CardTitle>
                    <CardDescription className="capitalize">
                      {currentLevel} Level
                      {questionStates[currentExercise?.id]?.solutionWatched && (
                        <span className="ml-2 text-orange-600 font-semibold">
                          (Solution watched - won't count)
                        </span>
                      )}
                    </CardDescription>
                  </div>
                  {currentExercise?.solutionVideoId && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleWatchSolution}
                      className="border-orange-300 text-orange-700 hover:bg-orange-50"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Watch Solution
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-lg font-medium">{currentExercise?.question}</div>

                <RadioGroup
                  value={questionStates[currentExercise?.id]?.answer || ""}
                  onValueChange={handleAnswerChange}
                >
                  <div className="space-y-3">
                    {(() => {
                      // Parse options from JSON string or use default
                      let parsedOptions: string[] = [];
                      try {
                        if (currentExercise?.options) {
                          parsedOptions = JSON.parse(currentExercise.options);
                        }
                      } catch (e) {
                        console.error('Failed to parse options:', e);
                      }
                      // If no options, show placeholder
                      if (parsedOptions.length === 0) {
                        parsedOptions = ["Option A", "Option B", "Option C", "Option D", "Option E"];
                      }
                      return parsedOptions.map((optionValue, index) => {
                        const optionLabel = String.fromCharCode(65 + index); // A, B, C, D, E
                        return (
                          <div key={index} className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                            <RadioGroupItem value={optionValue} id={`option-${index}`} />
                            <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                              <span className="font-semibold mr-2">{optionLabel}.</span> {optionValue}
                            </Label>
                          </div>
                        );
                      });
                    })()}
                  </div>
                </RadioGroup>

                <div className="flex items-center justify-between pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentQuestionIndex === 0}
                  >
                    Previous
                  </Button>

                  <div className="text-sm text-gray-600">
                    {exercises.filter((_, idx) => questionStates[exercises[idx]?.id]?.answer !== "").length} / {exercises.length} answered
                  </div>

                  {currentQuestionIndex < exercises.length - 1 ? (
                    <Button onClick={handleNext}>
                      Next
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmit}
                      disabled={!allQuestionsAnswered}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      Submit Answers
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {exercises.length === 0 && (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No exercises available for this level yet.
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
