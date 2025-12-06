import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/common/SectionHeader";
import { InfoBlock } from "@/components/common/InfoBlock";
import { DiagramBox, DiagramArrow } from "@/components/common/DiagramBox";
import {
  Rocket,
  GitBranch,
  Brain,
  Network,
  Cpu,
  Sparkles,
  Users,
  Globe,
  Layers,
  Bot,
  Zap,
  Eye,
  MessageSquare,
  ArrowRight,
} from "lucide-react";

const Future = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1s" }} />
        
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeader
            badge="Perspectives"
            title="Vision Future"
            description="Exploration des évolutions possibles de TVR et de son rôle dans la transformation de l'ingénierie système automobile."
          />
        </div>
      </section>

      {/* Vision 1: Full ALM Integration */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="glass-card p-8 mb-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 flex-shrink-0">
                  <Layers className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    TVR intégré dans un outil complet de gestion d'exigences
                  </h2>
                  <p className="text-muted-foreground">
                    À terme, TVR pourrait devenir un composant central des plateformes ALM, 
                    offrant une vérification de traçabilité en temps réel à chaque modification.
                  </p>
                </div>
              </div>
              
              <div className="glass-card p-6 mb-6">
                <h3 className="font-semibold text-foreground mb-4 text-center">Architecture cible</h3>
                <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                  <DiagramBox label="Interface utilisateur" sublabel="DOORS / Polarion" variant="muted" />
                  <DiagramArrow direction="right" />
                  <DiagramBox label="TVR Engine" sublabel="API temps réel" variant="primary" />
                  <DiagramArrow direction="right" />
                  <DiagramBox label="Feedback" sublabel="Validations & alertes" variant="accent" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <Sparkles className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground text-sm mb-1">Validation continue</h4>
                  <p className="text-xs text-muted-foreground">
                    Chaque lien créé est vérifié instantanément par TVR
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <Zap className="w-5 h-5 text-accent mb-2" />
                  <h4 className="font-medium text-foreground text-sm mb-1">Suggestions proactives</h4>
                  <p className="text-xs text-muted-foreground">
                    TVR propose automatiquement des liens pertinents
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <Eye className="w-5 h-5 text-emerald-400 mb-2" />
                  <h4 className="font-medium text-foreground text-sm mb-1">Dashboard qualité</h4>
                  <p className="text-xs text-muted-foreground">
                    Vue temps réel de la santé de la traçabilité
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision 2: Graph Neural Networks */}
      <section className="py-16 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="glass-card p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex-shrink-0">
                  <Network className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    TVR + Graph Neural Networks
                  </h2>
                  <p className="text-muted-foreground">
                    L'intégration de réseaux de neurones graphiques (GNN) permettrait de 
                    modéliser les relations complexes entre exigences comme un graphe et 
                    d'exploiter sa structure pour des prédictions plus précises.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="p-6 rounded-lg bg-secondary/50 border border-border">
                  <h3 className="font-semibold text-foreground mb-4">Avantages des GNN</h3>
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <GitBranch className="w-4 h-4 text-purple-400 mt-0.5" />
                      Capture des dépendances transitives entre exigences
                    </li>
                    <li className="flex items-start gap-2">
                      <GitBranch className="w-4 h-4 text-purple-400 mt-0.5" />
                      Détection de clusters d'exigences liées
                    </li>
                    <li className="flex items-start gap-2">
                      <GitBranch className="w-4 h-4 text-purple-400 mt-0.5" />
                      Prédiction de liens manquants par propagation
                    </li>
                    <li className="flex items-start gap-2">
                      <GitBranch className="w-4 h-4 text-purple-400 mt-0.5" />
                      Analyse d'impact automatisée
                    </li>
                  </ul>
                </div>
                
                <div className="p-6 rounded-lg bg-secondary/50 border border-border">
                  <h3 className="font-semibold text-foreground mb-4">Architecture hybride</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <DiagramBox label="Exigences" variant="muted" size="sm" />
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      <DiagramBox label="Graphe" variant="accent" size="sm" />
                    </div>
                    <div className="flex items-center gap-2">
                      <DiagramBox label="GNN" variant="primary" size="sm" />
                      <span className="text-muted-foreground text-sm">+</span>
                      <DiagramBox label="LLM" variant="primary" size="sm" />
                    </div>
                    <div className="flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      <DiagramBox label="Décision enrichie" variant="accent" size="sm" />
                    </div>
                  </div>
                </div>
              </div>
              
              <InfoBlock type="tip" title="Synergy GNN + LLM">
                Le GNN capture la structure du graphe de traçabilité tandis que le LLM 
                comprend la sémantique des textes. Leur combinaison offre le meilleur 
                des deux mondes.
              </InfoBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Vision 3: Full Automation */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="glass-card p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500/30 to-orange-500/30 flex-shrink-0">
                  <Cpu className="w-8 h-8 text-amber-400" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    Automatisation complète de la traçabilité
                  </h2>
                  <p className="text-muted-foreground">
                    Vision à long terme : un système capable de créer, valider et 
                    maintenir automatiquement l'intégralité des liens de traçabilité 
                    avec une intervention humaine minimale.
                  </p>
                </div>
              </div>
              
              <div className="glass-card p-6 mb-6">
                <h3 className="font-semibold text-foreground mb-4 text-center">Pipeline autonome</h3>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <DiagramBox label="Nouvelles exigences" variant="muted" size="sm" />
                    <ArrowRight className="w-4 h-4 text-primary" />
                    <DiagramBox label="Analyse TVR" variant="primary" size="sm" />
                    <ArrowRight className="w-4 h-4 text-primary" />
                    <DiagramBox label="Création liens" variant="accent" size="sm" />
                    <ArrowRight className="w-4 h-4 text-primary" />
                    <DiagramBox label="Validation auto" variant="primary" size="sm" />
                    <ArrowRight className="w-4 h-4 text-emerald-400" />
                    <DiagramBox label="Traçabilité complète" variant="accent" size="sm" />
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-center">
                  <p className="text-2xl font-bold text-emerald-400 mb-1">99%</p>
                  <p className="text-xs text-muted-foreground">Couverture automatique</p>
                </div>
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30 text-center">
                  <p className="text-2xl font-bold text-blue-400 mb-1">&lt;1min</p>
                  <p className="text-xs text-muted-foreground">Par exigence ajoutée</p>
                </div>
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30 text-center">
                  <p className="text-2xl font-bold text-purple-400 mb-1">0</p>
                  <p className="text-xs text-muted-foreground">Intervention manuelle</p>
                </div>
                <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30 text-center">
                  <p className="text-2xl font-bold text-amber-400 mb-1">24/7</p>
                  <p className="text-xs text-muted-foreground">Monitoring continu</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision 4: Predictive Traceability */}
      <section className="py-16 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="glass-card p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/30 to-blue-500/30 flex-shrink-0">
                  <Brain className="w-8 h-8 text-cyan-400" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    Traçabilité prédictive
                  </h2>
                  <p className="text-muted-foreground">
                    Au-delà de la validation réactive, TVR pourrait anticiper les besoins 
                    de traçabilité avant même que les exigences soient finalisées.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-lg bg-secondary/50 border border-border">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Eye className="w-5 h-5 text-cyan-400" />
                    Prédiction d'impact
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Lors de la modification d'une exigence système, TVR prédit automatiquement 
                    les exigences logiciel qui devront être mises à jour.
                  </p>
                  <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                    <p className="text-xs text-cyan-400">
                      <strong>Exemple :</strong> "La modification de SYS-BRAKE-001 impactera 
                      probablement SW-BRAKE-015, SW-BRAKE-022 et TEST-BRAKE-003."
                    </p>
                  </div>
                </div>
                
                <div className="p-6 rounded-lg bg-secondary/50 border border-border">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    Suggestion proactive
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    TVR suggère des exigences à créer basées sur l'analyse des patterns 
                    existants et des standards du domaine.
                  </p>
                  <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
                    <p className="text-xs text-purple-400">
                      <strong>Exemple :</strong> "Basé sur SYS-ABS-001, il est recommandé 
                      de créer une exigence de diagnostic associée."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision 5: AI Copilot */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="glass-card p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/30 to-teal-500/30 flex-shrink-0 animate-pulse-glow">
                  <Bot className="w-8 h-8 text-emerald-400" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    TVR comme Copilot pour ingénieurs système
                  </h2>
                  <p className="text-muted-foreground">
                    L'évolution ultime : TVR devient un assistant conversationnel intelligent 
                    qui accompagne les ingénieurs dans toutes leurs tâches de traçabilité.
                  </p>
                </div>
              </div>
              
              <div className="glass-card p-6 mb-6 bg-gradient-to-br from-card to-secondary/50">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  Interface conversationnelle
                </h3>
                
                <div className="space-y-4">
                  {/* User message */}
                  <div className="flex justify-end">
                    <div className="max-w-md p-3 rounded-lg bg-primary text-primary-foreground text-sm">
                      "Quelles exigences sont impactées si je modifie la stratégie de freinage d'urgence ?"
                    </div>
                  </div>
                  
                  {/* AI response */}
                  <div className="flex justify-start">
                    <div className="max-w-md p-3 rounded-lg bg-secondary/80 border border-border text-sm text-foreground">
                      <p className="mb-2">
                        <strong className="text-emerald-400">TVR Copilot :</strong>
                      </p>
                      <p className="text-muted-foreground mb-2">
                        J'ai identifié 12 exigences liées à la stratégie AEB :
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• 5 exigences logiciel (SW-BRAKE-*)</li>
                        <li>• 4 cas de test (TEST-BRAKE-*)</li>
                        <li>• 3 exigences de sécurité (SAF-*)</li>
                      </ul>
                      <p className="text-xs text-accent mt-2">
                        Voulez-vous que je génère un rapport d'impact détaillé ?
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <Users className="w-5 h-5 text-primary mb-2" />
                  <h4 className="font-medium text-foreground text-sm mb-1">Collaboration augmentée</h4>
                  <p className="text-xs text-muted-foreground">
                    TVR facilite la communication entre équipes système et logiciel
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <Globe className="w-5 h-5 text-accent mb-2" />
                  <h4 className="font-medium text-foreground text-sm mb-1">Multi-projet</h4>
                  <p className="text-xs text-muted-foreground">
                    Partage de connaissances entre différents projets véhicule
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <Rocket className="w-5 h-5 text-amber-400 mb-2" />
                  <h4 className="font-medium text-foreground text-sm mb-1">Formation continue</h4>
                  <p className="text-xs text-muted-foreground">
                    TVR apprend des retours utilisateurs pour s'améliorer
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-16 bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent mb-6">
              <Rocket className="w-8 h-8 text-primary-foreground" />
            </div>
            
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              L'avenir de l'ingénierie système
            </h2>
            
            <p className="text-muted-foreground mb-8">
              TVR n'est pas seulement un outil de validation — c'est une vision de l'avenir 
              où l'intelligence artificielle et l'expertise humaine collaborent pour créer 
              des véhicules plus sûrs, développés plus efficacement.
            </p>
            
            <div className="glass-card p-6 text-left">
              <h3 className="font-semibold text-foreground mb-4 text-center">
                Feuille de route indicative
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 text-right text-sm font-medium text-primary">2025</div>
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <div className="text-sm text-muted-foreground">Prototype TVR — Validation de concept</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-20 text-right text-sm font-medium text-accent">2026</div>
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <div className="text-sm text-muted-foreground">Intégration pilote avec outils ALM</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-20 text-right text-sm font-medium text-purple-400">2027</div>
                  <div className="w-3 h-3 rounded-full bg-purple-400" />
                  <div className="text-sm text-muted-foreground">TVR + GNN — Analyse de graphe avancée</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-20 text-right text-sm font-medium text-emerald-400">2028+</div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <div className="text-sm text-muted-foreground">TVR Copilot — Assistant intelligent déployé</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Future;
