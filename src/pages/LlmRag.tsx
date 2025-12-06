import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FeatureCard } from "@/components/common/FeatureCard";
import { InfoBlock } from "@/components/common/InfoBlock";
import { DiagramBox, DiagramArrow } from "@/components/common/DiagramBox";
import { CodeBlock } from "@/components/common/CodeBlock";
import {
  Brain,
  Zap,
  Database,
  Search,
  CheckCircle,
  XCircle,
  ArrowRight,
  Lightbulb,
  AlertTriangle,
  Target,
  Layers,
  RefreshCw,
} from "lucide-react";

const LlmRag = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeader
            badge="Technologies IA"
            title="Pourquoi les LLMs ? Pourquoi le RAG ?"
            description="Comprendre les technologies d'intelligence artificielle qui permettent à TVR d'analyser et de valider automatiquement les liens de traçabilité."
          />
        </div>
      </section>

      {/* Limitations of Classical Methods */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-amber-500/20">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Limitations des méthodes classiques
              </h2>
            </div>
            
            <p className="text-muted-foreground mb-8">
              Avant l'avènement des LLMs, les approches traditionnelles pour valider la traçabilité 
              présentaient de nombreuses limites.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <XCircle className="w-5 h-5 text-red-400" />
                  <h3 className="font-semibold text-foreground">Correspondance par mots-clés</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Recherche de correspondances exactes entre termes, ignorant le contexte sémantique.
                </p>
                <CodeBlock title="Exemple de faux négatif">
{`Exigence 1: "Le véhicule doit s'arrêter"
Exigence 2: "Le système de freinage doit stopper le mouvement"

→ Aucun mot commun, mais sémantiquement liés !`}
                </CodeBlock>
              </div>
              
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <XCircle className="w-5 h-5 text-red-400" />
                  <h3 className="font-semibold text-foreground">Règles manuelles</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Création de règles métier spécifiques, coûteuses à maintenir et non généralisables.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">•</span>
                    Temps de développement élevé
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">•</span>
                    Maintenance difficile
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">•</span>
                    Pas d'adaptation aux nouveaux contextes
                  </li>
                </ul>
              </div>
            </div>
            
            <InfoBlock type="info" title="Le défi sémantique">
              Les méthodes classiques échouent car elles ne comprennent pas le <strong>sens</strong> 
              des exigences. Deux phrases peuvent utiliser des mots complètement différents tout en 
              décrivant le même concept technique.
            </InfoBlock>
          </div>
        </div>
      </section>

      {/* How LLMs Understand Language */}
      <section className="py-16 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-purple-500/20">
                <Brain className="w-5 h-5 text-purple-400" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Comment les LLMs comprennent le langage
              </h2>
            </div>
            
            <p className="text-muted-foreground mb-8">
              Les Large Language Models (LLMs) comme GPT, Claude ou LLaMA sont entraînés sur 
              d'immenses corpus de textes pour développer une compréhension sémantique profonde.
            </p>
            
            <div className="glass-card p-8 mb-8">
              <h3 className="font-display text-lg font-semibold text-foreground mb-6 text-center">
                Architecture Transformer simplifiée
              </h3>
              <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                <DiagramBox label="Texte d'entrée" sublabel="Exigence système" variant="muted" />
                <DiagramArrow direction="right" />
                <DiagramBox label="Tokenization" sublabel="Découpage" variant="secondary" />
                <DiagramArrow direction="right" />
                <DiagramBox label="Embeddings" sublabel="Vecteurs" variant="primary" />
                <DiagramArrow direction="right" />
                <DiagramBox label="Attention" sublabel="Contexte" variant="accent" />
                <DiagramArrow direction="right" />
                <DiagramBox label="Sortie" sublabel="Compréhension" variant="primary" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FeatureCard
                icon={Layers}
                title="Embeddings"
                description="Chaque mot est converti en un vecteur numérique capturant son sens dans un espace multidimensionnel."
                variant="glass"
              />
              <FeatureCard
                icon={Target}
                title="Attention"
                description="Le modèle apprend quels mots sont importants en relation avec les autres dans une phrase."
                variant="glass"
              />
              <FeatureCard
                icon={Brain}
                title="Contexte"
                description="Les LLMs comprennent les nuances, les synonymes et les relations implicites entre concepts."
                variant="glass"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Zero-Shot Fails */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-red-500/20">
                <XCircle className="w-5 h-5 text-red-400" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Pourquoi le Zero-Shot échoue
              </h2>
            </div>
            
            <p className="text-muted-foreground mb-8">
              Le <strong className="text-foreground">zero-shot prompting</strong> consiste à demander 
              directement au LLM de répondre sans lui fournir d'exemples. Dans le contexte de la 
              traçabilité automobile, cette approche montre ses limites.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Zero-shot example */}
              <div className="glass-card p-6 border-red-500/30">
                <div className="flex items-center gap-2 mb-4">
                  <XCircle className="w-5 h-5 text-red-400" />
                  <h3 className="font-semibold text-foreground">Prompt Zero-Shot</h3>
                </div>
                <CodeBlock title="Prompt simple">
{`Ces deux exigences sont-elles liées ?

Exigence 1: "SYS-BRAKE-001: Le système 
doit assurer un freinage d'urgence."

Exigence 2: "SW-BRAKE-015: La fonction 
AEB doit calculer la distance de freinage."

Répondez par Oui ou Non.`}
                </CodeBlock>
                <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                  <p className="text-sm text-red-400">
                    <strong>Problème :</strong> Le LLM manque de contexte sur les conventions 
                    de nommage, le vocabulaire métier et les règles de traçabilité spécifiques.
                  </p>
                </div>
              </div>
              
              {/* With context */}
              <div className="glass-card p-6 border-emerald-500/30">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-semibold text-foreground">Avec contexte RAG</h3>
                </div>
                <CodeBlock title="Prompt enrichi">
{`Exemples de liens valides :
- SYS-BRAKE → SW-BRAKE (même domaine)
- "freinage d'urgence" ≈ "AEB" (synonymes)

Ces deux exigences sont-elles liées ?

Exigence 1: "SYS-BRAKE-001..."
Exigence 2: "SW-BRAKE-015..."

Répondez et justifiez.`}
                </CodeBlock>
                <div className="mt-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <p className="text-sm text-emerald-400">
                    <strong>Solution :</strong> Le RAG fournit des exemples pertinents qui 
                    guident le raisonnement du LLM.
                  </p>
                </div>
              </div>
            </div>
            
            <InfoBlock type="warning" title="Taux d'erreur en zero-shot">
              Dans nos expériences, le zero-shot produit jusqu'à <strong>40% de faux positifs</strong> 
              sur des paires d'exigences complexes, contre moins de 10% avec RAG.
            </InfoBlock>
          </div>
        </div>
      </section>

      {/* How RAG Improves Robustness */}
      <section className="py-16 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-accent/20">
                <Search className="w-5 h-5 text-accent" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Comment le RAG améliore la robustesse
              </h2>
            </div>
            
            <p className="text-muted-foreground mb-8">
              <strong className="text-foreground">RAG (Retrieval-Augmented Generation)</strong> combine 
              la puissance des LLMs avec une base de connaissances externe pour fournir des réponses 
              plus précises et contextualisées.
            </p>
            
            {/* RAG Pipeline Diagram */}
            <div className="glass-card p-8 mb-8">
              <h3 className="font-display text-lg font-semibold text-foreground mb-6 text-center">
                Pipeline RAG
              </h3>
              <div className="space-y-6">
                {/* Step 1 */}
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary-foreground">1</span>
                  </div>
                  <DiagramBox label="Requête" sublabel="Paire d'exigences à analyser" variant="muted" className="flex-1" />
                </div>
                
                <div className="flex justify-center">
                  <DiagramArrow direction="down" label="Vectorisation" />
                </div>
                
                {/* Step 2 */}
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary-foreground">2</span>
                  </div>
                  <div className="flex-1 flex items-center gap-4">
                    <DiagramBox label="Embedding" sublabel="Vecteur de la requête" variant="primary" className="flex-1" />
                    <Search className="w-5 h-5 text-accent" />
                    <DiagramBox label="Base vectorielle" sublabel="Exemples annotés" variant="accent" className="flex-1" />
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <DiagramArrow direction="down" label="Recherche similarité" />
                </div>
                
                {/* Step 3 */}
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary-foreground">3</span>
                  </div>
                  <DiagramBox label="Top-K exemples" sublabel="Exemples les plus similaires" variant="secondary" className="flex-1" />
                </div>
                
                <div className="flex justify-center">
                  <DiagramArrow direction="down" label="Augmentation du prompt" />
                </div>
                
                {/* Step 4 */}
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary-foreground">4</span>
                  </div>
                  <div className="flex-1 flex items-center gap-4">
                    <DiagramBox label="Prompt enrichi" sublabel="Requête + Exemples" variant="primary" className="flex-1" />
                    <Brain className="w-5 h-5 text-purple-400" />
                    <DiagramBox label="LLM" sublabel="Génération" variant="accent" className="flex-1" />
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <DiagramArrow direction="down" />
                </div>
                
                {/* Output */}
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-background" />
                  </div>
                  <DiagramBox label="Décision" sublabel="Lien valide / invalide + justification" variant="primary" className="flex-1" />
                </div>
              </div>
            </div>
            
            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-5 h-5 text-amber-400" />
                  <h3 className="font-semibold text-foreground">Apprentissage contextuel</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Le LLM "apprend" des exemples similaires au moment de l'inférence, 
                  sans nécessiter de réentraînement coûteux.
                </p>
              </div>
              
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <RefreshCw className="w-5 h-5 text-blue-400" />
                  <h3 className="font-semibold text-foreground">Mise à jour facile</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Ajouter de nouveaux exemples à la base vectorielle suffit pour 
                  améliorer les performances, sans modifier le modèle.
                </p>
              </div>
              
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-semibold text-foreground">Spécialisation domaine</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  La base d'exemples capture le vocabulaire et les conventions 
                  spécifiques à l'industrie automobile.
                </p>
              </div>
              
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-5 h-5 text-purple-400" />
                  <h3 className="font-semibold text-foreground">Explicabilité</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Les exemples récupérés justifient la décision du modèle, 
                  facilitant l'audit et la confiance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Comparison */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
              Comparaison : Zero-Shot vs RAG
            </h2>
            
            <div className="glass-card p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Zero-shot side */}
                <div>
                  <h3 className="font-display text-lg font-semibold text-red-400 mb-4 flex items-center gap-2">
                    <XCircle className="w-5 h-5" />
                    Zero-Shot
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                      <p className="text-sm text-muted-foreground mb-2">Entrée :</p>
                      <p className="text-sm text-foreground">
                        "Ces exigences sont-elles liées ?"
                      </p>
                    </div>
                    <DiagramArrow direction="down" />
                    <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                      <p className="text-sm text-muted-foreground mb-2">LLM (sans contexte) :</p>
                      <p className="text-sm text-foreground">
                        "Probablement oui... ou peut-être non..."
                      </p>
                    </div>
                    <DiagramArrow direction="down" />
                    <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                      <p className="text-sm text-red-400">
                        ❌ Réponse incertaine, sans justification solide
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* RAG side */}
                <div>
                  <h3 className="font-display text-lg font-semibold text-emerald-400 mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Avec RAG
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                      <p className="text-sm text-muted-foreground mb-2">Entrée + Retrieval :</p>
                      <p className="text-sm text-foreground">
                        "Ces exigences sont-elles liées ?"<br />
                        <span className="text-accent">+ 5 exemples similaires annotés</span>
                      </p>
                    </div>
                    <DiagramArrow direction="down" />
                    <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                      <p className="text-sm text-muted-foreground mb-2">LLM (avec contexte) :</p>
                      <p className="text-sm text-foreground">
                        "Oui, car elles partagent le même domaine fonctionnel et..."
                      </p>
                    </div>
                    <DiagramArrow direction="down" />
                    <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                      <p className="text-sm text-emerald-400">
                        ✓ Réponse précise avec justification basée sur des exemples
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default LlmRag;
