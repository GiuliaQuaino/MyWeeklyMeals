"use client"

import { useState, useEffect } from "react"
import { Heart, X, Clock, ChefHat } from "lucide-react"

interface Recipe {
  id: string
  name: string
  description: string
  calories: number
  protein: number
  carbs: number
  fat: number
  prepTime: string
  difficulty: "Facile" | "Medio" | "Difficile"
  image: string
  ingredients: string[]
  steps: string[]
  allergens: string[] // added allergens array
}

const RECIPES: Recipe[] = [
  {
    id: "1",
    name: "Insalata di Quinoa e Verdure",
    description: "Un'insalata leggera e nutriente, perfetta per pranzi salutari",
    calories: 280,
    protein: 12,
    carbs: 38,
    fat: 8,
    prepTime: "15 min",
    difficulty: "Facile",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ada?w=400&h=300&fit=crop",
    ingredients: ["Quinoa", "Pomodori", "Cetriolo", "Cipolla rossa", "Olio d'oliva", "Limone"],
    steps: [
      "Cuocere la quinoa in acqua bollente salata per 15 minuti",
      "Lasciare raffreddare la quinoa a temperatura ambiente",
      "Tagliare i pomodori e il cetriolo a cubetti",
      "Affettare finemente la cipolla rossa",
      "Mescolare tutti gli ingredienti in una ciotola",
      "Condire con olio d'oliva e succo di limone",
      "Aggiustare di sale e pepe a piacere",
      "Servire freddo",
    ],
    allergens: [],
  },
  {
    id: "2",
    name: "Petto di Pollo Grigliato",
    description: "Proteina magra e versatile, ideale per qualsiasi pasto",
    calories: 220,
    protein: 42,
    carbs: 0,
    fat: 5,
    prepTime: "20 min",
    difficulty: "Facile",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop",
    ingredients: ["Petto di pollo", "Aglio", "Olio d'oliva", "Limone", "Sale", "Pepe"],
    steps: [
      "Pulire il petto di pollo e rimuovere eventuali nervetti",
      "Marinare con aglio, olio d'oliva, limone, sale e pepe per 30 minuti",
      "Riscaldare una griglia o una padella antiaderente a fuoco alto",
      "Grigliare il pollo 6-7 minuti per lato a fuoco medio-alto",
      "Verificare che la temperatura interna raggiunga 75°C",
      "Lasciare riposare per 5 minuti prima di servire",
      "Servire caldo",
    ],
    allergens: [],
  },
  {
    id: "3",
    name: "Buddha Bowl Mediterranea",
    description: "Un piatto completo con tutti i macronutrienti essenziali",
    calories: 420,
    protein: 18,
    carbs: 45,
    fat: 15,
    prepTime: "25 min",
    difficulty: "Medio",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    ingredients: ["Riso integrale", "Ceci", "Spinaci", "Barbabietola", "Feta", "Tahina"],
    steps: [
      "Cuocere il riso integrale secondo le indicazioni sulla confezione",
      "Cuocere i ceci in acqua salata per 20 minuti se freschi",
      "Rosolare gli spinaci in padella per 3-4 minuti",
      "Tagliare la barbabietola in cubetti",
      "Preparare una salsa con tahina e limone",
      "Assemblare la bowl: riso, ceci, spinaci, barbabietola",
      "Aggiungere feta sbriciolata in cima",
      "Condire con salsa di tahina",
    ],
    allergens: ["Lattosio", "Soia"],
  },
  {
    id: "4",
    name: "Salmone al Forno",
    description: "Ricco di omega-3, ottimo per la salute del cuore",
    calories: 380,
    protein: 38,
    carbs: 5,
    fat: 22,
    prepTime: "30 min",
    difficulty: "Medio",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    ingredients: ["Filetto di salmone", "Limone", "Aneto", "Olio d'oliva", "Aglio", "Sale"],
    steps: [
      "Preriscaldare il forno a 200°C",
      "Pulire il filetto di salmone e controllare le spine",
      "Posizionare il salmone su carta forno",
      "Condire con aglio, aneto, limone, olio e sale",
      "Infornare per 12-15 minuti",
      "Verificare la cottura con una forchetta",
      "Servire caldo con verdure a scelta",
    ],
    allergens: ["Pesce"],
  },
  {
    id: "5",
    name: "Smoothie Proteico Banana",
    description: "Perfetto come colazione o spuntino post-allenamento",
    calories: 280,
    protein: 25,
    carbs: 32,
    fat: 6,
    prepTime: "5 min",
    difficulty: "Facile",
    image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop",
    ingredients: ["Banana", "Proteine in polvere", "Latte", "Burro di arachidi", "Miele"],
    steps: [
      "Aggiungere il latte nel frullatore",
      "Aggiungere la banana tagliata a pezzi",
      "Aggiungere il misurino di proteine in polvere",
      "Aggiungere un cucchiaio di burro di arachidi",
      "Aggiungere un cucchiaio di miele",
      "Frullare fino a ottenere un composto liscio",
      "Versare in un bicchiere e servire subito",
      "Opzionale: aggiungere ghiaccio per un smoothie più freddo",
    ],
    allergens: ["Lattosio", "Arachidi"],
  },
  {
    id: "6",
    name: "Pasta Integrale Pomodoro",
    description: "Carboidrati complessi con un sugo leggero",
    calories: 350,
    protein: 14,
    carbs: 58,
    fat: 7,
    prepTime: "20 min",
    difficulty: "Facile",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop",
    ingredients: ["Pasta integrale", "Pomodori", "Aglio", "Olio d'oliva", "Basilico", "Parmigiano"],
    steps: [
      "Portare l'acqua a ebollizione in una pentola grande",
      "Aggiungere sale e la pasta",
      "Cuocere secondo i tempi indicati sulla confezione",
      "Nel frattempo, soffriggere aglio in olio d'oliva",
      "Aggiungere i pomodori tritati al soffritto",
      "Cuocere il sugo per 10-12 minuti",
      "Aggiungere basilico fresco prima di spegnere",
      "Scolare la pasta e condire con il sugo",
      "Aggiungere parmigiano grattugiato a piacere",
    ],
    allergens: ["Glutine", "Lattosio"],
  },
]

export default function RecipesSuggestions() {
  const [favorites, setFavorites] = useState<string[]>([])
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>(RECIPES)
  const [userIntolerances, setUserIntolerances] = useState<string[]>([])

  useEffect(() => {
    const userProfile = localStorage.getItem("user_profile")
    if (userProfile) {
      const parsed = JSON.parse(userProfile)
      const intolerances = parsed.intolerances || []
      setUserIntolerances(intolerances)

      // Filter recipes based on user intolerances
      const filtered = RECIPES.filter((recipe) => !recipe.allergens.some((allergen) => intolerances.includes(allergen)))
      setFilteredRecipes(filtered)
    }
  }, [])

  const toggleFavorite = (recipeId: string) => {
    setFavorites((prev) => (prev.includes(recipeId) ? prev.filter((id) => id !== recipeId) : [...prev, recipeId]))
  }

  return (
    <main className="flex-1 overflow-auto">
      <div className="min-h-screen bg-background p-4 md:p-6">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Ricette Consigliate</h1>
          <p className="text-sm text-muted-foreground">Scopri ricette salutari e nutrienti</p>
          {userIntolerances.length > 0 && (
            <p className="text-sm text-amber-600 mt-2">
              Le ricette sono filtrate in base alle tue intolleranze: {userIntolerances.join(", ")}
            </p>
          )}
        </div>

        {/* Recipes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((recipe) => (
              <div
                key={recipe.id}
                onClick={() => setSelectedRecipe(recipe)}
                className="bg-card rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              >
                {/* Recipe Image */}
                <div className="relative h-48 md:h-40 bg-muted overflow-hidden">
                  <img
                    src={recipe.image || "/placeholder.svg"}
                    alt={recipe.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  {/* Favorite Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleFavorite(recipe.id)
                    }}
                    className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:bg-red-50 transition-colors"
                  >
                    <Heart
                      size={20}
                      className={favorites.includes(recipe.id) ? "fill-red-500 text-red-500" : "text-gray-400"}
                    />
                  </button>
                </div>

                {/* Recipe Info */}
                <div className="p-4">
                  <h2 className="text-lg font-bold text-foreground mb-2">{recipe.name}</h2>
                  <p className="text-sm text-muted-foreground mb-3">{recipe.description}</p>

                  {/* Meta Info */}
                  <div className="flex gap-2 mb-3 flex-wrap">
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                      {recipe.prepTime}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        recipe.difficulty === "Facile"
                          ? "bg-green-100 text-green-700"
                          : recipe.difficulty === "Medio"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {recipe.difficulty}
                    </span>
                  </div>

                  {/* Macros */}
                  <div className="grid grid-cols-4 gap-2 mb-3 p-2 bg-muted rounded-lg">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Kcal</p>
                      <p className="font-bold text-sm text-foreground">{recipe.calories}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Proteine</p>
                      <p className="font-bold text-sm text-foreground">{recipe.protein}g</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Carbs</p>
                      <p className="font-bold text-sm text-foreground">{recipe.carbs}g</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Fat</p>
                      <p className="font-bold text-sm text-foreground">{recipe.fat}g</p>
                    </div>
                  </div>

                  {/* Ingredients */}
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-1">Ingredienti:</p>
                    <p className="text-xs text-muted-foreground">{recipe.ingredients.join(", ")}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-lg text-muted-foreground">
                Non ci sono ricette disponibili per le tue intolleranze. Modifica le tue preferenze nel profilo.
              </p>
            </div>
          )}
        </div>
      </div>

      {selectedRecipe && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-card rounded-xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">{selectedRecipe.name}</h2>
              <button
                onClick={() => setSelectedRecipe(null)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              {/* Recipe Image */}
              <div className="mb-6 rounded-lg overflow-hidden h-64 md:h-80">
                <img
                  src={selectedRecipe.image || "/placeholder.svg"}
                  alt={selectedRecipe.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Calorie</p>
                  <p className="text-xl font-bold text-foreground">{selectedRecipe.calories}</p>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Proteine</p>
                  <p className="text-xl font-bold text-foreground">{selectedRecipe.protein}g</p>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Carboidrati</p>
                  <p className="text-xl font-bold text-foreground">{selectedRecipe.carbs}g</p>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Grassi</p>
                  <p className="text-xl font-bold text-foreground">{selectedRecipe.fat}g</p>
                </div>
              </div>

              {/* Meta Info */}
              <div className="flex gap-4 mb-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-emerald-600" />
                  <span className="text-sm font-medium text-foreground">{selectedRecipe.prepTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ChefHat size={18} className="text-emerald-600" />
                  <span
                    className={`text-sm font-medium ${
                      selectedRecipe.difficulty === "Facile"
                        ? "text-green-600"
                        : selectedRecipe.difficulty === "Medio"
                          ? "text-yellow-600"
                          : "text-red-600"
                    }`}
                  >
                    {selectedRecipe.difficulty}
                  </span>
                </div>
              </div>

              {/* Ingredients */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-foreground mb-3">Ingredienti</h3>
                <ul className="space-y-2">
                  {selectedRecipe.ingredients.map((ingredient, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                      <span className="w-2 h-2 bg-emerald-600 rounded-full"></span>
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Steps */}
              <div>
                <h3 className="text-lg font-bold text-foreground mb-3">Preparazione</h3>
                <ol className="space-y-3">
                  {selectedRecipe.steps.map((step, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 bg-emerald-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {idx + 1}
                      </span>
                      <span className="text-muted-foreground pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
