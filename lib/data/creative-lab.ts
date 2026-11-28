export interface CreativeLabSlot {
  id: string
  index: string
  title: string
  medium: "AI Image Generation" | "AI Video Workflow" | "Interior & Product Concept"
  status: "Editable Studio Slot"
  concept: string
  creativeDirection: string
  productionWorkflow: string
  toolsUsed: string[]
  promptDevelopment: string
  finalResult: string
  previewImage?: string
}

export const creativeLabSlots: CreativeLabSlot[] = [
  {
    id: "product-furniture-concept",
    index: "LAB // 01",
    title: "Furniture & Product Visual Concept",
    medium: "Interior & Product Concept",
    status: "Editable Studio Slot",
    concept:
      "Commercial product staging and architectural furniture visualization exploring lighting, material texture, and minimal spatial composition.",
    creativeDirection:
      "High-contrast editorial studio lighting with warm architectural shadows and tactile surface detail.",
    productionWorkflow:
      "Concept framing → Reference moodboard → Iterative prompt refinement → Composition & lighting pass.",
    toolsUsed: ["AI Image Generation", "Creative Prompt Engineering", "Visual Storytelling"],
    promptDevelopment:
      "[Add your real prompt notes, camera/lighting parameters, and iteration highlights here.]",
    finalResult:
      "[Attach your real rendered product or furniture concept asset when ready.]",
  },
  {
    id: "cinematic-ai-video",
    index: "LAB // 02",
    title: "Cinematic AI Video & CGI Sequence",
    medium: "AI Video Workflow",
    status: "Editable Studio Slot",
    concept:
      "Short-form commercial visual storytelling combining AI-generated keyframes with motion-directed video sequences.",
    creativeDirection:
      "Controlled camera movement, cohesive color grading, and deliberate pacing tailored for commercial brand concepts.",
    productionWorkflow:
      "Storyboarding → Keyframe generation → Motion prompt direction → Sequence assembly.",
    toolsUsed: ["AI Video Generation", "Cinematic CGI Concepts", "Prompt Direction"],
    promptDevelopment:
      "[Add your real motion prompts, framing cues, and pacing notes here.]",
    finalResult:
      "[Link or embed your real AI video preview here once uploaded.]",
  },
  {
    id: "interior-spatial-study",
    index: "LAB // 03",
    title: "Interior Spatial & Material Study",
    medium: "AI Image Generation",
    status: "Editable Studio Slot",
    concept:
      "Architectural interior concept exploring natural daylighting, concrete/wood materiality, and commercial mood.",
    creativeDirection:
      "Clean geometric lines, restrained palette, and atmospheric depth.",
    productionWorkflow:
      "Spatial brief → Prompt architecture → Material & light iteration → Curated output.",
    toolsUsed: ["AI Image Generation", "Interior Concepts", "Art Direction"],
    promptDevelopment:
      "[Add your real spatial prompt structure and lighting iterations here.]",
    finalResult:
      "[Replace with your verified interior concept visual.]",
  },
]
