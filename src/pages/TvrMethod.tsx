import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StepCard } from "@/components/common/StepCard";
import { InfoBlock } from "@/components/common/InfoBlock";
import { DiagramBox, DiagramArrow } from "@/components/common/DiagramBox";
import { CodeBlock } from "@/components/common/CodeBlock";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
  Cpu,
  Search,
  Brain,
  CheckCircle,
  XCircle,
  RefreshCw,
  Database,
  FileText,
  Zap,
  ArrowRight,
  Play,
} from "lucide-react";

const TvrMethod = () => {
  const [simulationResult, setSimulationResult] = useState<null | "valid" | "invalid">(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const runSimulation = (type: "valid" | "invalid") => {
    setIsSimulating(true);
    setSimulationResult(null);
    setTimeout(() => {
      setSimulationResult(type);
      setIsSimulating(false);
    }, 2000);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeader
            badge="Pipeline Complet"
            title="La Méthode TVR"
            description="Traceability Validation and Recovery : un pipeline intelligent combinant retrieval, LLM et mécanismes de récupération pour automatiser la validation des liens de traçabilité."
          />
        </div>
      </section>

      {/* Pipeline Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
              Vue d'ensemble du Pipeline TVR
            </h2>
            
            <div className="glass-card p-8">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                <DiagramBox 
                  icon={FileText}
                  label="Exigences" 
                  sublabel="Paire à analyser" 
                  variant="muted" 
                  size="lg"
                />
                <DiagramArrow direction="right" label="Vectorisation" />
                <DiagramBox 
                  icon={Search}
                  label="Retrieval" 
                  sublabel="Exemples similaires" 
                  variant="accent" 
                  size="lg"
                />
                <DiagramArrow direction="right" label="Augmentation" />
                <DiagramBox 
                  icon={Brain}
                  label="LLM" 
                  sublabel="Analyse sémantique" 
                  variant="primary" 
                  size="lg"
                />
                <DiagramArrow direction="right" label="Décision" />
                <DiagramBox 
                  icon={RefreshCw}
                  label="Recovery" 
                  sublabel="Correction si invalide" 
                  variant="secondary" 
                  size="lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Steps */}
      <section className="py-16 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-foreground mb-12 text-center">
              Explication détaillée de chaque étape
            </h2>
            
            <div className="space-y-2">
              <StepCard
                number={1}
                title="Préparation des données"
                description="Les exigences système et logiciel sont extraites des outils ALM (DOORS, Polarion, etc.) et normalisées dans un format unifié."
              >
                <CodeBlock title="Exemple de format normalisé" language="json">
{`{
  "id": "SYS-BRAKE-001",
  "text": "Le système doit assurer un freinage d'urgence 
           en moins de 0.5 secondes",
  "type": "system",
  "domain": "braking",
  "asil": "D"
}`}
                </CodeBlock>
              </StepCard>
              
              <StepCard
                number={2}
                title="Vectorisation (Embedding)"
                description="Chaque exigence est convertie en un vecteur numérique dense à l'aide d'un modèle d'embedding spécialisé (ex: sentence-transformers). Ces vecteurs capturent le sens sémantique du texte."
              >
                <div className="glass-card p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-2">Texte original</p>
                      <p className="text-sm text-foreground">"Freinage d'urgence"</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-primary" />
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-2">Vecteur</p>
                      <p className="text-xs font-mono text-accent">[0.23, -0.45, 0.12, ...]</p>
                    </div>
                  </div>
                </div>
              </StepCard>
              
              <StepCard
                number={3}
                title="Retrieval (Récupération)"
                description="Pour une nouvelle paire d'exigences à analyser, le système recherche les K exemples les plus similaires dans la base vectorielle. Ces exemples sont des paires déjà annotées (valide/invalide) par des experts."
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <p className="text-xs text-muted-foreground mb-2">Exemple récupéré #1</p>
                    <p className="text-sm text-foreground mb-1">SYS-ABS-001 → SW-ABS-010</p>
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                      <CheckCircle className="w-3 h-3" /> Valide
                    </span>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <p className="text-xs text-muted-foreground mb-2">Exemple récupéré #2</p>
                    <p className="text-sm text-foreground mb-1">SYS-LIGHT-005 → SW-BRAKE-003</p>
                    <span className="inline-flex items-center gap-1 text-xs text-red-400">
                      <XCircle className="w-3 h-3" /> Invalide
                    </span>
                  </div>
                </div>
              </StepCard>
              
              <StepCard
                number={4}
                title="Prompt Augmenté"
                description="Le prompt envoyé au LLM est enrichi avec les exemples récupérés, fournissant un contexte précis pour la décision. Cette technique de few-shot learning améliore significativement la précision."
              >
                <CodeBlock title="Structure du prompt TVR" language="text">
{`[CONTEXTE]
Vous êtes un expert en traçabilité automobile.
Analysez si les deux exigences suivantes sont liées.

[EXEMPLES]
Exemple 1: SYS-ABS-001 ↔ SW-ABS-010 → VALIDE
(même domaine fonctionnel, dérivation correcte)

Exemple 2: SYS-LIGHT-005 ↔ SW-BRAKE-003 → INVALIDE  
(domaines différents, pas de lien logique)

[REQUÊTE]
Exigence A: {exigence_systeme}
Exigence B: {exigence_logiciel}

Décidez: VALIDE ou INVALIDE, avec justification.`}
                </CodeBlock>
              </StepCard>
              
              <StepCard
                number={5}
                title="Analyse LLM"
                description="Le LLM analyse la paire d'exigences en s'appuyant sur le contexte fourni. Il génère une décision (valide/invalide) accompagnée d'une justification explicite."
              >
                <InfoBlock type="tip" title="Modèles supportés">
                  TVR est compatible avec différents LLMs : GPT-4, Claude, LLaMA, Mistral. 
                  Le choix dépend des contraintes de confidentialité et de performance.
                </InfoBlock>
              </StepCard>
              
              <StepCard
                number={6}
                title="Recovery (Récupération)"
                description="Si un lien est identifié comme invalide ou manquant, le module de recovery propose des corrections : suggestions de liens alternatifs, identification d'exigences orphelines, recommandations de reformulation."
              >
                <div className="glass-card p-4">
                  <div className="flex items-start gap-3">
                    <RefreshCw className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm text-foreground font-medium mb-1">Suggestion de recovery</p>
                      <p className="text-sm text-muted-foreground">
                        "Le lien SYS-001 → SW-042 est invalide. Suggestion : 
                        lier SYS-001 à SW-015 (similarité 0.89) qui traite du même domaine fonctionnel."
                      </p>
                    </div>
                  </div>
                </div>
              </StepCard>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Simulation */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
              Mini-Simulation TVR
            </h2>
            <p className="text-center text-muted-foreground mb-8">
              Testez le comportement de TVR sur deux scénarios différents.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Scenario 1: Valid Link */}
              <div className="glass-card p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  Scénario 1 : Lien valide
                </h3>
                
                <div className="space-y-4 mb-6">
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <p className="text-xs text-muted-foreground mb-1">Exigence Système</p>
                    <p className="text-sm text-foreground">
                      <strong>SYS-BRAKE-001:</strong> "Le système de freinage doit réduire 
                      la vitesse du véhicule de 100 km/h à 0 en moins de 35 mètres."
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <p className="text-xs text-muted-foreground mb-1">Exigence Logiciel</p>
                    <p className="text-sm text-foreground">
                      <strong>SW-BRAKE-015:</strong> "Le module de calcul de freinage doit 
                      déterminer la pression hydraulique nécessaire pour atteindre la 
                      décélération cible de 9.8 m/s²."
                    </p>
                  </div>
                </div>
                
                <Button 
                  variant="hero" 
                  className="w-full"
                  onClick={() => runSimulation("valid")}
                  disabled={isSimulating}
                >
                  {isSimulating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Analyse en cours...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Lancer l'analyse TVR
                    </>
                  )}
                </Button>
                
                {simulationResult === "valid" && (
                  <div className="mt-4 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 animate-fade-in">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                      <span className="font-semibold text-emerald-400">LIEN VALIDE</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <strong>Justification TVR :</strong> Les deux exigences appartiennent 
                      au domaine "freinage". SW-BRAKE-015 dérive directement de SYS-BRAKE-001 
                      en spécifiant le calcul de pression pour atteindre la décélération requise. 
                      La correspondance distance → décélération est physiquement cohérente.
                    </p>
                  </div>
                )}
              </div>
              
              {/* Scenario 2: Invalid Link */}
              <div className="glass-card p-6">
                <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                  Scénario 2 : Lien invalide
                </h3>
                
                <div className="space-y-4 mb-6">
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <p className="text-xs text-muted-foreground mb-1">Exigence Système</p>
                    <p className="text-sm text-foreground">
                      <strong>SYS-LIGHT-007:</strong> "Le système d'éclairage doit activer 
                      les feux de croisement automatiquement en dessous de 300 lux."
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <p className="text-xs text-muted-foreground mb-1">Exigence Logiciel</p>
                    <p className="text-sm text-foreground">
                      <strong>SW-BRAKE-022:</strong> "Le logiciel ABS doit moduler la 
                      pression de freinage à une fréquence de 15 Hz minimum."
                    </p>
                  </div>
                </div>
                
                <Button 
                  variant="glass" 
                  className="w-full"
                  onClick={() => runSimulation("invalid")}
                  disabled={isSimulating}
                >
                  {isSimulating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Analyse en cours...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Lancer l'analyse TVR
                    </>
                  )}
                </Button>
                
                {simulationResult === "invalid" && (
                  <div className="mt-4 p-4 rounded-lg bg-red-500/10 border border-red-500/30 animate-fade-in">
                    <div className="flex items-center gap-2 mb-2">
                      <XCircle className="w-5 h-5 text-red-400" />
                      <span className="font-semibold text-red-400">LIEN INVALIDE</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      <strong>Justification TVR :</strong> Les exigences appartiennent à des 
                      domaines fonctionnels différents (éclairage vs freinage). Aucun lien 
                      logique ou fonctionnel ne les relie. Le préfixe SYS-LIGHT ne correspond 
                      pas au domaine SW-BRAKE.
                    </p>
                    <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
                      <p className="text-xs text-accent">
                        <strong>Suggestion Recovery :</strong> Lier SYS-LIGHT-007 à SW-LIGHT-003 
                        ("Lecture capteur luminosité") - similarité 0.94
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className="py-16 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
              Détails Techniques
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Database className="w-5 h-5 text-primary" />
                  <h3 className="font-semibold text-foreground">Base vectorielle</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Modèle d'embedding : all-MiniLM-L6-v2</li>
                  <li>• Dimension des vecteurs : 384</li>
                  <li>• Base de données : FAISS / Pinecone</li>
                  <li>• Métrique de similarité : Cosine</li>
                </ul>
              </div>
              
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold text-foreground">Configuration LLM</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Modèle : GPT-4 / Claude 3</li>
                  <li>• Température : 0.1 (déterministe)</li>
                  <li>• Top-K retrieval : 5 exemples</li>
                  <li>• Max tokens : 500</li>
                </ul>
              </div>
              
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5 text-amber-400" />
                  <h3 className="font-semibold text-foreground">Performance</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Précision : 92% sur dataset de test</li>
                  <li>• Rappel : 89%</li>
                  <li>• F1-Score : 0.90</li>
                  <li>• Temps par paire : ~1.2s</li>
                </ul>
              </div>
              
              <div className="glass-card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <RefreshCw className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-semibold text-foreground">Recovery</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Seuil de suggestion : similarité &gt; 0.75</li>
                  <li>• Max suggestions : 3 par exigence</li>
                  <li>• Taux de correction acceptée : 78%</li>
                  <li>• Détection orphelins : activée</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TvrMethod;
