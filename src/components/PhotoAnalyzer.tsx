import React, { useState, useRef } from "react";
import { Camera, Upload, Trash2, Sparkles, Check, AlertCircle, X, ShieldAlert } from "lucide-react";
import { AnalysisResponse, MealType } from "../types";

interface PhotoAnalyzerProps {
  onAddFood: (food: {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    servingSize: string;
    mealType: MealType;
    imageUrl?: string;
  }) => void;
  onClose: () => void;
}

export default function PhotoAnalyzer({ onAddFood, onClose }: PhotoAnalyzerProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("");
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);
  const [mealType, setMealType] = useState<MealType>("Lunch");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Start Camera
  const startCamera = async () => {
    setErrorMessage(null);
    setAnalysisResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsCameraActive(true);
    } catch (err: any) {
      console.error("Camera access failed", err);
      setErrorMessage(
        "Could not access the camera. If you are inside an iframe, camera access might be restricted by your browser. Please upload a file instead!"
      );
    }
  };

  // Stop Camera
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  // Snap Photo
  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg");
        setSelectedImage(dataUrl);
        setMimeType("image/jpeg");
        stopCamera();
      }
    }
  };

  // Handle File selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setMimeType(file.type || "image/jpeg");
      };
      reader.readAsDataURL(file);
      setAnalysisResult(null);
      setErrorMessage(null);
    }
  };

  // Trigger Analyze API
  const analyzeImage = async () => {
    if (!selectedImage) return;
    setIsAnalyzing(true);
    setErrorMessage(null);
    try {
      const response = await fetch("/api/analyze-food", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: selectedImage,
          mimeType: mimeType,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Server failed to analyze food.");
      }

      const result: AnalysisResponse = await response.json();
      setAnalysisResult(result);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "Failed to analyze food. Please check your internet connection and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleConfirmLog = () => {
    if (!analysisResult) return;
    onAddFood({
      name: analysisResult.name,
      calories: analysisResult.calories,
      protein: analysisResult.protein,
      carbs: analysisResult.carbs,
      fats: analysisResult.fats,
      servingSize: analysisResult.servingSize,
      mealType: mealType,
      imageUrl: selectedImage || undefined,
    });
    onClose();
  };

  return (
    <div id="photo-analyzer-modal" className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in">
      <div className="bg-[#0b091a]/95 border border-fuchsia-500/20 rounded-3xl w-full max-w-2xl overflow-hidden shadow-[0_0_50px_rgba(217,70,239,0.15)] relative my-8">
        
        {/* Dynamic Glowing Accents inside Modal */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-fuchsia-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-800/80 flex justify-between items-center bg-[#070512]/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-fuchsia-500 to-cyan-500 flex items-center justify-center text-slate-950 font-black shadow-md">
              <Camera className="w-4.5 h-4.5" />
            </div>
            <div>
              <h2 className="text-sm font-black text-white font-outfit uppercase tracking-widest">AI SNAP CALIBRATOR 📸</h2>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Instant portion sizing & macro assessment</p>
            </div>
          </div>
          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="text-slate-400 hover:text-white transition p-2 rounded-xl hover:bg-slate-900 border border-transparent hover:border-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {errorMessage && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex gap-3 text-rose-200 text-xs font-semibold">
              <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
              <div>
                <p className="font-bold uppercase tracking-wide">Calibration Error</p>
                <p className="mt-1 text-rose-300/90 leading-relaxed font-medium">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* Capture Stage */}
          {!analysisResult && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Media capture box */}
              <div className="border-2 border-dashed border-fuchsia-500/25 hover:border-fuchsia-500/50 rounded-2xl bg-slate-950/60 flex flex-col items-center justify-center min-h-[300px] p-4 relative overflow-hidden group transition-all duration-300">
                {isCameraActive ? (
                  <div className="absolute inset-0 w-full h-full flex flex-col justify-between">
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover"
                      playsInline
                      muted
                    />
                    {/* Retro viewfinder corners */}
                    <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-fuchsia-500" />
                    <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-fuchsia-500" />
                    <div className="absolute bottom-16 left-4 w-4 h-4 border-b-2 border-l-2 border-fuchsia-500" />
                    <div className="absolute bottom-16 right-4 w-4 h-4 border-b-2 border-r-2 border-fuchsia-500" />
                    
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2.5 px-4 z-20">
                      <button
                        onClick={capturePhoto}
                        className="bg-gradient-to-r from-fuchsia-500 to-pink-500 text-slate-950 font-black text-xs py-2.5 px-6 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
                      >
                        SHUTTER 📸
                      </button>
                      <button
                        onClick={stopCamera}
                        className="bg-[#070512] border border-slate-800 hover:bg-slate-900 text-slate-300 font-black text-xs py-2.5 px-5 rounded-xl transition duration-200 cursor-pointer"
                      >
                        CLOSE
                      </button>
                    </div>
                  </div>
                ) : selectedImage ? (
                  <div className="absolute inset-0 w-full h-full flex flex-col justify-between">
                    <img
                      src={selectedImage}
                      alt="Food selection"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 px-4 z-20">
                      <button
                        onClick={() => setSelectedImage(null)}
                        className="bg-rose-600/90 hover:bg-rose-500 text-white font-black text-xs py-2.5 px-5 rounded-xl flex items-center gap-1.5 shadow-md transition-all duration-200 hover:scale-105 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> REMOVE FILE
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-6 flex flex-col items-center">
                    <div className="w-14 h-14 rounded-2xl bg-[#070512] border border-slate-800 flex items-center justify-center text-slate-400 mb-4 group-hover:border-fuchsia-500/50 transition-all duration-300 shadow-inner">
                      <Upload className="w-6 h-6 text-fuchsia-400 group-hover:animate-bounce" />
                    </div>
                    <p className="text-sm text-white font-black font-outfit uppercase tracking-wider">AHAAR SCANNER</p>
                    <p className="text-xs text-slate-400 mt-2 max-w-[220px] leading-relaxed font-semibold">
                      Drag-and-drop a photo, choose an image file, or trigger your live camera feed.
                    </p>
                    <div className="flex gap-2.5 mt-6">
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 text-xs font-black py-2.5 px-4 rounded-xl transition cursor-pointer"
                      >
                        SELECT IMAGE
                      </button>
                      <button
                        onClick={startCamera}
                        className="bg-fuchsia-500/10 border border-fuchsia-500/20 hover:bg-fuchsia-500/20 text-fuchsia-400 text-xs font-black py-2.5 px-4 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <Camera className="w-3.5 h-3.5" /> LIVE CAMERA
                      </button>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </div>
                )}
              </div>

              {/* Action and explanation box */}
              <div className="flex flex-col justify-between bg-slate-950/40 p-5 rounded-2xl border border-slate-900">
                <div className="space-y-4">
                  <h3 className="text-xs font-black text-white flex items-center gap-2 font-outfit uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-fuchsia-400" /> Neural Lens Calibrator
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">
                    Chef Gemini reads ingredients, calculates estimated ghee/butter/oils, portion density, and splits macro values specifically optimized for standard everyday Indian plates.
                  </p>
                  
                  <div className="pt-2">
                    <label className="block text-[9px] text-fuchsia-400 font-black mb-2 uppercase tracking-widest">
                      CALIBRATE TO MEAL SLOT
                    </label>
                    <div className="grid grid-cols-4 gap-1 p-1 bg-[#070512] rounded-xl border border-slate-900">
                      {(["Breakfast", "Lunch", "Dinner", "Snack"] as MealType[]).map((type) => (
                        <button
                          key={type}
                          onClick={() => setMealType(type)}
                          className={`py-1.5 text-[9px] rounded-lg font-black uppercase tracking-wider transition duration-300 cursor-pointer ${
                            mealType === type
                              ? "bg-gradient-to-r from-fuchsia-500 to-pink-500 text-slate-950"
                              : "text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          {type === "Snack" ? "SNACK" : type.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  {selectedImage ? (
                    <button
                      onClick={analyzeImage}
                      disabled={isAnalyzing}
                      className="w-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-slate-950 text-xs font-black py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(217,70,239,0.25)] disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] transition duration-300 cursor-pointer"
                    >
                      {isAnalyzing ? (
                        <>
                          <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                          RUNNING NEURAL PARSING...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" /> CALIBRATE MACROS NOW
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full bg-slate-900 text-slate-600 border border-slate-950 text-xs font-black py-3.5 rounded-xl cursor-not-allowed transition"
                    >
                      CHOOSE FOOD PHOTO FIRST
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* AI Scanning Radar Overlay */}
          {isAnalyzing && (
            <div className="flex flex-col items-center justify-center py-16 text-center space-y-4 bg-slate-950/30 rounded-2xl border border-slate-900 relative overflow-hidden">
              {/* Cyber laser scanner animation */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent shadow-[0_0_15px_rgba(217,70,239,0.8)] animate-[scan_2s_ease-in-out_infinite]" />
              <div className="relative w-24 h-24 flex items-center justify-center">
                <div className="absolute inset-0 bg-fuchsia-500/10 rounded-full animate-ping opacity-30" />
                <div className="absolute inset-2 bg-gradient-to-tr from-fuchsia-500 to-cyan-500 blur-sm opacity-20 rounded-full animate-pulse" />
                <div className="w-16 h-16 rounded-full bg-[#070512] flex items-center justify-center border border-fuchsia-500/30">
                  <Camera className="w-7 h-7 text-fuchsia-400 animate-pulse" />
                </div>
              </div>
              <div>
                <p className="text-sm font-black text-white font-outfit uppercase tracking-widest">Neural Scan Activated...</p>
                <p className="text-[10px] text-slate-400 mt-1.5 max-w-[320px] mx-auto leading-relaxed">
                  Parsing dish taxonomy, portion geometry, relative oil metrics, and compiling accurate protein coefficients.
                </p>
              </div>
            </div>
          )}

          {/* Analysis Result State */}
          {analysisResult && !isAnalyzing && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-[#070512] border border-slate-900 rounded-2xl p-5 flex flex-col md:flex-row gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl -z-10 pointer-events-none" />
                {selectedImage && (
                  <div className="w-full md:w-44 h-44 rounded-xl overflow-hidden border border-fuchsia-500/20 flex-shrink-0 shadow-md">
                    <img
                      src={selectedImage}
                      alt="Analyzed food"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="text-lg font-black text-white uppercase tracking-wide font-outfit">{analysisResult.name}</h3>
                        <p className="text-xs text-slate-400 mt-1">Calibrated Portion: <strong className="text-fuchsia-400">{analysisResult.servingSize}</strong></p>
                      </div>
                      <div className="bg-emerald-500/10 text-emerald-400 font-bold text-[9px] uppercase tracking-widest px-3 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1.5 shadow-sm shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" /> {analysisResult.confidence}% AI VIBE ACCURATE
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 mt-4 leading-relaxed bg-[#0b091a] border border-slate-900 p-3.5 rounded-xl italic font-medium">
                      "{analysisResult.description}"
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-black uppercase tracking-wider">
                    <span className="bg-fuchsia-500/10 text-fuchsia-400 px-3 py-1 rounded-lg border border-fuchsia-500/15">
                      TARGET BLOCK: <strong className="text-white ml-1">{mealType}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Nutrients Cards */}
              <div className="grid grid-cols-4 gap-3 font-outfit">
                <div className="bg-[#070512] border border-slate-900 rounded-2xl p-4 text-center shadow-md relative group hover:border-cyan-500/20 transition duration-300">
                  <span className="text-[8px] text-slate-400 font-black uppercase tracking-widest block mb-1">Energy</span>
                  <strong className="text-xl md:text-2xl font-black text-cyan-400">{analysisResult.calories}</strong>
                  <span className="text-[9px] text-slate-500 font-bold block mt-0.5">kcal</span>
                </div>
                <div className="bg-[#070512] border border-slate-900 rounded-2xl p-4 text-center shadow-md relative group hover:border-fuchsia-500/20 transition duration-300">
                  <span className="text-[8px] text-slate-400 font-black uppercase tracking-widest block mb-1">Protein</span>
                  <strong className="text-xl md:text-2xl font-black text-fuchsia-400">{analysisResult.protein}g</strong>
                  <span className="text-[9px] text-slate-500 font-bold block mt-0.5">{Math.round(analysisResult.protein * 4)} kcal</span>
                </div>
                <div className="bg-[#070512] border border-slate-900 rounded-2xl p-4 text-center shadow-md relative group hover:border-cyan-500/20 transition duration-300">
                  <span className="text-[8px] text-slate-400 font-black uppercase tracking-widest block mb-1">Carbs</span>
                  <strong className="text-xl md:text-2xl font-black text-cyan-400">{analysisResult.carbs}g</strong>
                  <span className="text-[9px] text-slate-500 font-bold block mt-0.5">{Math.round(analysisResult.carbs * 4)} kcal</span>
                </div>
                <div className="bg-[#070512] border border-slate-900 rounded-2xl p-4 text-center shadow-md relative group hover:border-amber-500/20 transition duration-300">
                  <span className="text-[8px] text-slate-400 font-black uppercase tracking-widest block mb-1">Fats</span>
                  <strong className="text-xl md:text-2xl font-black text-amber-400">{analysisResult.fats}g</strong>
                  <span className="text-[9px] text-slate-500 font-bold block mt-0.5">{Math.round(analysisResult.fats * 9)} kcal</span>
                </div>
              </div>

              {/* Confirm logger buttons */}
              <div className="flex flex-col sm:flex-row gap-3 bg-[#070512]/60 p-4 border border-slate-900 rounded-2xl">
                <button
                  onClick={handleConfirmLog}
                  className="flex-1 bg-gradient-to-r from-fuchsia-500 to-pink-500 text-slate-950 font-black text-xs py-3.5 rounded-xl hover:scale-[1.02] active:scale-98 transition duration-300 shadow-[0_0_15px_rgba(217,70,239,0.25)] cursor-pointer uppercase tracking-wider font-outfit"
                >
                  ADD DISH TO {mealType === "Snack" ? "SNACKS" : mealType.toUpperCase()}
                </button>
                <button
                  onClick={() => {
                    setAnalysisResult(null);
                    setErrorMessage(null);
                  }}
                  className="bg-[#110e2c]/80 border border-fuchsia-500/15 hover:border-fuchsia-500/30 hover:bg-[#110e2c] text-fuchsia-400 font-black text-xs py-3.5 px-6 rounded-xl transition duration-300 cursor-pointer uppercase tracking-wider"
                >
                  Retake Photo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
