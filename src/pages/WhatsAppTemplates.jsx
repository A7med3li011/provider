import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Video,
  Send,
  Info,
  Image as ImageIcon,
  FileText,
  File,
  Plus,
  Minus,
  Smartphone,
  Check,
  Upload,
  Globe,
  Phone,
  X,
} from "lucide-react";
import { BRAND } from "../config/constants";

const WhatsAppTemplates = () => {
  const [templateName, setTemplateName] = useState("");
  const [language, setLanguage] = useState("en_US");
  const [headerType, setHeaderType] = useState("none");
  const [headerText, setHeaderText] = useState("");
  const [headerMedia, setHeaderMedia] = useState(null);
  const [messageText, setMessageText] = useState("");
  const [footerText, setFooterText] = useState("");
  const [useAI, setUseAI] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [messageStyle, setMessageStyle] = useState("friendly");
  const [messageLength, setMessageLength] = useState(0);
  const [addEmojis, setAddEmojis] = useState(true);
  const [category, setCategory] = useState("UTILITY");
  const [detectedVariables, setDetectedVariables] = useState([]);
  const [variableExamples, setVariableExamples] = useState({});
  const [buttonType, setButtonType] = useState("none");
  const [ctaButtons, setCtaButtons] = useState([]);

  // Auto-detect variables in text
  useEffect(() => {
    const allText = `${headerText} ${messageText} ${footerText}`;
    const variableRegex = /\{\{(\d+)\}\}/g;
    const matches = allText.matchAll(variableRegex);
    const foundVariables = new Set();

    for (const match of matches) {
      foundVariables.add(parseInt(match[1]));
    }

    const sortedVariables = Array.from(foundVariables).sort((a, b) => a - b);
    setDetectedVariables(sortedVariables);
  }, [headerText, messageText, footerText]);

  const handleGenerateMessage = () => {
    const generatedMessage = `Hi {{1}},\n\nThank you for your interest in ${BRAND.name}! We're excited to help you with your messaging needs.\n\nYour appointment is scheduled for {{2}}.\n\nBest regards,\nThe ${BRAND.name} Team`;
    setMessageText(generatedMessage);
  };

  const addVariable = () => {
    const nextVarNum = detectedVariables.length > 0 ? Math.max(...detectedVariables) + 1 : 1;
    setMessageText(messageText + `{{${nextVarNum}}}`);
  };

  const removeVariable = (varNum) => {
    const regex = new RegExp(`\\{\\{${varNum}\\}\\}`, 'g');
    setHeaderText(headerText.replace(regex, ''));
    setMessageText(messageText.replace(regex, ''));
    setFooterText(footerText.replace(regex, ''));

    // Remove example value
    const newExamples = { ...variableExamples };
    delete newExamples[varNum];
    setVariableExamples(newExamples);
  };

  const setVariableExample = (varNum, value) => {
    setVariableExamples({
      ...variableExamples,
      [varNum]: value,
    });
  };

  // Render text with highlighted variables
  const renderTextWithHighlightedVariables = (text, showExamples = false) => {
    if (!text) return "Your message text will appear here...";

    const parts = [];
    let lastIndex = 0;
    const variableRegex = /\{\{(\d+)\}\}/g;
    let match;

    while ((match = variableRegex.exec(text)) !== null) {
      // Add text before the variable
      if (match.index > lastIndex) {
        parts.push(
          <span key={`text-${lastIndex}`}>
            {text.substring(lastIndex, match.index)}
          </span>
        );
      }

      const varNum = parseInt(match[1]);
      const exampleValue = variableExamples[varNum];

      // Add the highlighted variable or example value
      parts.push(
        <span
          key={`var-${match.index}`}
          className="inline-flex items-center bg-gradient-to-r from-[#47b5ff]/20 to-[#3a9de6]/20 text-[#47b5ff] px-2 py-0.5 rounded font-semibold border border-[#47b5ff]/30"
        >
          {showExamples && exampleValue ? exampleValue : match[0]}
        </span>
      );

      lastIndex = match.index + match[0].length;
    }

    // Add remaining text
    if (lastIndex < text.length) {
      parts.push(
        <span key={`text-${lastIndex}`}>
          {text.substring(lastIndex)}
        </span>
      );
    }

    return parts.length > 0 ? parts : text;
  };

  const addCtaButton = () => {
    if (ctaButtons.length < 3) {
      setCtaButtons([
        ...ctaButtons,
        { id: Date.now(), type: "quick_reply", label: "", value: "" },
      ]);
    }
  };

  const removeCtaButton = (id) => {
    setCtaButtons(ctaButtons.filter((btn) => btn.id !== id));
  };

  const updateCtaButton = (id, field, value) => {
    setCtaButtons(
      ctaButtons.map((btn) => (btn.id === id ? { ...btn, [field]: value } : btn))
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="h-full flex gap-6"
    >
      {/* Left Panel - Form */}
      <div className="flex-1 overflow-y-auto pr-2">
        {/* Header Banner */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] rounded-2xl p-6 mb-6 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <FileText className="w-6 h-6" />
                Need Help Creating WhatsApp Templates?
              </h2>
              <p className="text-white/90">
                Watch a quick video walkthrough to learn how to design and submit your
                WhatsApp templates easily.
              </p>
            </div>
            <button className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-all backdrop-blur-sm">
              <Info className="w-4 h-4" />
              <span className="font-medium">Watch Tutorial</span>
            </button>
          </div>
        </motion.div>

        {/* Template Settings */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Template Settings</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Template Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="e.g., order_confirmation_2024"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all"
              />
              <p className="text-xs text-gray-500 mt-1">
                {templateName.length}/512 - lowercase, numbers, underscores only
              </p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Language <span className="text-red-500">*</span>
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all"
              >
                <option value="en_US">English (US)</option>
                <option value="ar">Arabic</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Header Section */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Header Section (Optional)</h3>
          <p className="text-sm text-gray-600 mb-4">Add media or location to grab attention</p>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Header Type</label>
            <div className="flex flex-wrap gap-2 mb-4">
              {[
                { value: "none", label: "None", icon: null },
                { value: "text", label: "Text", icon: FileText },
                { value: "image", label: "Image", icon: ImageIcon },
                { value: "video", label: "Video", icon: Video },
                { value: "document", label: "Document", icon: File },
              ].map((type) => (
                <button
                  key={type.value}
                  onClick={() => setHeaderType(type.value)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all ${
                    headerType === type.value
                      ? "bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] text-white border-[#47b5ff]"
                      : "bg-white text-gray-700 border-gray-200 hover:border-[#47b5ff]"
                  }`}
                >
                  {type.icon && <type.icon className="w-4 h-4" />}
                  <span className="font-medium">{type.label}</span>
                </button>
              ))}
            </div>

            {/* Dynamic Header Input */}
            <AnimatePresence mode="wait">
              {headerType === "text" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4"
                >
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Header Text</label>
                  <input
                    type="text"
                    value={headerText}
                    onChange={(e) => setHeaderText(e.target.value)}
                    placeholder="Enter header text"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all"
                  />
                </motion.div>
              )}

              {(headerType === "image" || headerType === "video" || headerType === "document") && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4"
                >
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Upload {headerType.charAt(0).toUpperCase() + headerType.slice(1)}
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-[#47b5ff] transition-all">
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-2">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">
                      {headerType === "image" && "PNG, JPG, GIF up to 5MB"}
                      {headerType === "video" && "MP4, MOV up to 16MB"}
                      {headerType === "document" && "PDF up to 100MB"}
                    </p>
                    <input type="file" className="hidden" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Message Body with AI */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Message Body <span className="text-red-500">*</span>
              </h3>
              <p className="text-sm text-gray-600">Main content with personalization variables</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Use AI</span>
              <button
                onClick={() => setUseAI(!useAI)}
                className={`relative w-12 h-6 rounded-full transition-all ${
                  useAI ? "bg-gradient-to-r from-[#47b5ff] to-[#3a9de6]" : "bg-gray-300"
                }`}
              >
                <div
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                    useAI ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>

          {useAI && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-gradient-to-br from-[#47b5ff]/10 to-[#3a9de6]/10 rounded-xl p-4 mb-4 border border-[#47b5ff]/20"
            >
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-[#47b5ff]" />
                <h4 className="font-semibold text-gray-900">Let AI write your message</h4>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  What do you want to say? <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Example: Send appointment confirmation with customer name and appointment date..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all resize-none"
                  rows={3}
                />
                <p className="text-xs text-gray-500 mt-1">
                  Describe your message. AI will automatically create variables for personalization.
                </p>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Message Style</label>
                <div className="flex flex-wrap gap-2">
                  {["Professional", "Friendly", "Casual", "Urgent", "Promotional"].map((style) => (
                    <button
                      key={style}
                      onClick={() => setMessageStyle(style.toLowerCase())}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        messageStyle === style.toLowerCase()
                          ? "bg-[#47b5ff] text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-semibold text-gray-700">
                  How many Length of Message
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setMessageLength(Math.max(0, messageLength - 1))}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-lg font-bold w-8 text-center">{messageLength}</span>
                  <button
                    onClick={() => setMessageLength(messageLength + 1)}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <input
                  type="checkbox"
                  checked={addEmojis}
                  onChange={(e) => setAddEmojis(e.target.checked)}
                  className="w-4 h-4 text-[#47b5ff] border-gray-300 rounded focus:ring-[#47b5ff]"
                />
                <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                  Add emojis 😊
                </label>
              </div>

              <button
                onClick={handleGenerateMessage}
                className="w-full bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-[#47b5ff]/30 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                Generate Message
              </button>
            </motion.div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Message Text</label>
            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Enter your message text. Use {{1}}, {{2}} for variables."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all resize-none"
              rows={8}
            />
            <p className="text-xs text-gray-500 mt-1">
              {messageText.length}/1024 characters
            </p>
          </div>
        </motion.div>

        {/* Variables Section */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Variables</h3>
              <p className="text-sm text-gray-600">Personalize your message with dynamic content</p>
            </div>
            <button
              onClick={addVariable}
              className="flex items-center gap-2 bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg hover:shadow-[#47b5ff]/30 transition-all"
            >
              <Plus className="w-4 h-4" />
              Add Variable
            </button>
          </div>

          {detectedVariables.length > 0 ? (
            <div className="space-y-3">
              <div className="bg-gradient-to-br from-[#47b5ff]/10 to-[#3a9de6]/10 rounded-xl p-4 border border-[#47b5ff]/20">
                <p className="text-sm text-gray-700 mb-3 font-semibold">
                  Detected Variables ({detectedVariables.length})
                </p>
                <div className="space-y-3">
                  {detectedVariables.map((varNum) => (
                    <div
                      key={varNum}
                      className="bg-white rounded-lg border border-gray-200 shadow-sm p-3"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono font-semibold text-[#47b5ff] text-sm">
                          {`{{${varNum}}}`}
                        </span>
                        <button
                          onClick={() => removeVariable(varNum)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                          title="Remove all instances"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                          Example Value
                        </label>
                        <input
                          type="text"
                          value={variableExamples[varNum] || ''}
                          onChange={(e) => setVariableExample(varNum, e.target.value)}
                          placeholder={`e.g., ${varNum === 1 ? 'John Doe' : varNum === 2 ? '2:00 PM' : 'Sample Value'}`}
                          className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all text-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-xs text-gray-500">
                Variables are automatically detected when you type {`{{number}}`} in header, body, or footer text. Set example values to preview how your template will look.
              </p>
            </div>
          ) : (
            <div className="text-center py-6 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
              <Info className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">
                No variables detected. Add variables by typing {`{{1}}`}, {`{{2}}`}, etc., or click "Add Variable"
              </p>
            </div>
          )}
        </motion.div>

        {/* Footer Section */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Footer (Optional)</h3>
          <p className="text-sm text-gray-600 mb-4">Add disclaimers or additional info</p>
          <div>
            <input
              type="text"
              value={footerText}
              onChange={(e) => setFooterText(e.target.value)}
              placeholder="e.g., Reply STOP to unsubscribe"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all"
            />
            <p className="text-xs text-gray-500 mt-1">{footerText.length}/60 characters</p>
          </div>
        </motion.div>

        {/* Interactive Buttons */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Interactive Buttons</h3>
          <p className="text-sm text-gray-600 mb-4">Add buttons for user interaction</p>

          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Button Type</label>
            <div className="flex gap-2">
              <button
                onClick={() => setButtonType("none")}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  buttonType === "none"
                    ? "bg-[#47b5ff] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                None
              </button>
              <button
                onClick={() => setButtonType("cta")}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  buttonType === "cta"
                    ? "bg-[#47b5ff] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Call to Action
              </button>
            </div>
          </div>

          {buttonType === "cta" && (
            <div className="space-y-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-2">
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-800">
                  Add up to 3 CTA buttons: Phone number or Website URL
                </p>
              </div>

              {ctaButtons.map((button, index) => (
                <div key={button.id} className="border-2 border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-gray-700">
                      settings.templates.button-{index + 1}
                    </span>
                    <button
                      onClick={() => removeCtaButton(button.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex gap-2 mb-3">
                    <button
                      onClick={() => updateCtaButton(button.id, "type", "quick_reply")}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 transition-all ${
                        button.type === "quick_reply"
                          ? "bg-[#47b5ff] text-white border-[#47b5ff]"
                          : "bg-white text-gray-700 border-gray-200"
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      Quick Reply
                    </button>
                    <button
                      onClick={() => updateCtaButton(button.id, "type", "url")}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 transition-all ${
                        button.type === "url"
                          ? "bg-[#47b5ff] text-white border-[#47b5ff]"
                          : "bg-white text-gray-700 border-gray-200"
                      }`}
                    >
                      <Globe className="w-4 h-4" />
                      Website URL
                    </button>
                    <button
                      onClick={() => updateCtaButton(button.id, "type", "phone")}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 transition-all ${
                        button.type === "phone"
                          ? "bg-[#47b5ff] text-white border-[#47b5ff]"
                          : "bg-white text-gray-700 border-gray-200"
                      }`}
                    >
                      <Phone className="w-4 h-4" />
                      Phone Call
                    </button>
                  </div>

                  <div className="mb-3">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Button Label
                    </label>
                    <input
                      type="text"
                      value={button.label}
                      onChange={(e) =>
                        updateCtaButton(button.id, "label", e.target.value)
                      }
                      placeholder="e.g., Visit Website"
                      className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all text-sm"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {button.label.length}/25
                    </p>
                  </div>

                  {button.type === "url" && (
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Website URL
                      </label>
                      <input
                        type="url"
                        value={button.value}
                        onChange={(e) =>
                          updateCtaButton(button.id, "value", e.target.value)
                        }
                        placeholder="https://example.com"
                        className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all text-sm"
                      />
                    </div>
                  )}

                  {button.type === "phone" && (
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={button.value}
                        onChange={(e) =>
                          updateCtaButton(button.id, "value", e.target.value)
                        }
                        placeholder="+1234567890"
                        className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#47b5ff]/50 focus:border-[#47b5ff] transition-all text-sm"
                      />
                    </div>
                  )}
                </div>
              ))}

              {ctaButtons.length < 3 && (
                <button
                  onClick={addCtaButton}
                  className="w-full border-2 border-dashed border-gray-300 rounded-xl py-3 text-sm font-medium text-gray-600 hover:border-[#47b5ff] hover:text-[#47b5ff] transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Call to Action Button
                </button>
              )}
            </div>
          )}
        </motion.div>

        {/* Submit Button */}
        <motion.div variants={itemVariants}>
          <button className="w-full bg-gradient-to-r from-[#47b5ff] to-[#3a9de6] text-white px-6 py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-[#47b5ff]/30 transition-all flex items-center justify-center gap-2">
            <Send className="w-5 h-5" />
            Submit for Review
          </button>
        </motion.div>
      </div>

      {/* Right Panel - Preview */}
      <motion.div
        variants={itemVariants}
        className="w-96 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl shadow-2xl p-4 flex-shrink-0 sticky top-0 h-fit"
      >
        <div className="bg-white rounded-xl overflow-hidden shadow-xl">
          {/* Phone Header */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-3 flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <div className="w-8 h-8 bg-gradient-to-br from-[#47b5ff] to-[#3a9de6] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold">Astra</span>
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-xs text-white/80">Active</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Video className="w-5 h-5" />
              <Smartphone className="w-5 h-5" />
              <div className="flex flex-col items-end text-xs">
                <span>100%</span>
                <span>9:41</span>
              </div>
            </div>
          </div>

          {/* Message Preview */}
          <div
            className="p-4 min-h-[400px]"
            style={{
              backgroundImage:
                "url(data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0icGF0dGVybiIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiPjxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjIiIGZpbGw9IiMwMDAwMDAiIG9wYWNpdHk9IjAuMDUiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjcGF0dGVybikiLz48L3N2Zz4=)",
              backgroundColor: "#e5ddd5",
            }}
          >
            <div className="bg-white rounded-lg shadow-md max-w-[85%] overflow-hidden">
              {/* Header Preview */}
              {headerType === "text" && headerText && (
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                  <p className="font-semibold text-gray-900">
                    {renderTextWithHighlightedVariables(headerText, true)}
                  </p>
                </div>
              )}
              {(headerType === "image" || headerType === "video" || headerType === "document") && (
                <div className="bg-gray-100 h-32 flex items-center justify-center border-b border-gray-200">
                  {headerType === "image" && <ImageIcon className="w-12 h-12 text-gray-400" />}
                  {headerType === "video" && <Video className="w-12 h-12 text-gray-400" />}
                  {headerType === "document" && <File className="w-12 h-12 text-gray-400" />}
                </div>
              )}

              {/* Message Body */}
              <div className="p-4">
                <div className="text-sm text-gray-900 whitespace-pre-wrap mb-2">
                  {renderTextWithHighlightedVariables(messageText, true)}
                </div>

                {/* Footer */}
                {footerText && (
                  <div className="text-xs text-gray-500 mt-3 pt-2 border-t border-gray-200">
                    {renderTextWithHighlightedVariables(footerText, true)}
                  </div>
                )}
              </div>

              {/* Buttons Preview */}
              {ctaButtons.length > 0 && (
                <div className="border-t border-gray-200">
                  {ctaButtons.map((button) => (
                    <button
                      key={button.id}
                      className="w-full text-center py-3 text-[#47b5ff] font-medium hover:bg-gray-50 transition-colors border-b border-gray-200 last:border-b-0 flex items-center justify-center gap-2"
                    >
                      {button.type === "url" && <Globe className="w-4 h-4" />}
                      {button.type === "phone" && <Phone className="w-4 h-4" />}
                      {button.type === "quick_reply" && <Check className="w-4 h-4" />}
                      {button.label || "Button Label"}
                    </button>
                  ))}
                </div>
              )}

              {/* Timestamp */}
              <div className="px-4 pb-3 flex justify-end items-center gap-1">
                <span className="text-xs text-gray-500">12:56 PM</span>
                <Check className="w-3 h-3 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="bg-gray-50 px-4 py-3 flex items-center gap-2 border-t border-gray-200">
            <button className="text-gray-500 hover:text-gray-700">😊</button>
            <button className="text-gray-500 hover:text-gray-700">📎</button>
            <input
              type="text"
              placeholder="Type a message"
              className="flex-1 bg-white rounded-full px-4 py-2 text-sm border border-gray-200 focus:outline-none focus:border-emerald-500"
            />
            <button className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-full p-2 hover:shadow-lg transition-all">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Template Analysis */}
        <div className="mt-4 bg-white/90 backdrop-blur-sm rounded-xl p-4">
          <h4 className="font-bold text-gray-900 mb-3">Template Analysis</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Category:</span>
              <span className="font-semibold text-gray-900">{category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Variables:</span>
              <span className="font-semibold text-gray-900">{detectedVariables.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Buttons:</span>
              <span className="font-semibold text-gray-900">{ctaButtons.length}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default WhatsAppTemplates;
