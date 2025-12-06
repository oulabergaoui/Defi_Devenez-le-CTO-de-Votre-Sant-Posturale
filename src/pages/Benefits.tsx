import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FeatureCard } from "@/components/common/FeatureCard";
import { InfoBlock } from "@/components/common/InfoBlock";
import {
  CheckCircle,
  XCircle,
  Clock,
  Shield,
  TrendingUp,
  Users,
  Database,
  Settings,
  AlertTriangle,
  Target,
  Zap,
  Brain,
  RefreshCw,
  FileText,
} from "lucide-react";

const Benefits = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-red-500/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeader
            badge="Analyse"
            title="Avantages & Limitations"
            description="Une évaluation objective et transparente du potentiel de la méthode TVR, de ses bénéfices concrets et des défis à relever."
          />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-emerald-500/20">
                <CheckCircle className="w-6 h-6 text-emerald-400" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Avantages de TVR
              </h2>
            </div>
            
            {/* Benefit 1: Time Savings */}
            <div className="glass-card p-8 mb-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex-shrink-0">
                  <Clock className="w-8 h-8 text-emerald-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    Gain de temps significatif pour les ingénieurs
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    L'automatisation de la vérification des liens de traçabilité libère les ingénieurs 
                    des tâches répétitives et chronophages, leur permettant de se concentrer sur des 
                    activités à plus haute valeur ajoutée.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border text-center">
                      <p className="text-3xl font-bold text-emerald-400 mb-1">-70%</p>
                      <p className="text-sm text-muted-foreground">Temps de vérification</p>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border text-center">
                      <p className="text-3xl font-bold text-emerald-400 mb-1">5→1</p>
                      <p className="text-sm text-muted-foreground">Jours par sprint</p>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border text-center">
                      <p className="text-3xl font-bold text-emerald-400 mb-1">1000+</p>
                      <p className="text-sm text-muted-foreground">Liens/heure analysés</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Benefit 2: Error Reduction */}
            <div className="glass-card p-8 mb-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex-shrink-0">
                  <Shield className="w-8 h-8 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    Réduction des erreurs de traçabilité
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    La vérification automatisée par IA élimine les erreurs humaines liées à la fatigue, 
                    l'inattention ou la méconnaissance du contexte. TVR maintient une cohérence parfaite 
                    dans l'analyse de milliers d'exigences.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
                      <h4 className="text-sm font-semibold text-red-400 mb-2 flex items-center gap-2">
                        <XCircle className="w-4 h-4" />
                        Sans TVR
                      </h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• 15-20% de liens incorrects</li>
                        <li>• Incohérences entre reviewers</li>
                        <li>• Exigences orphelines non détectées</li>
                      </ul>
                    </div>
                    <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                      <h4 className="text-sm font-semibold text-emerald-400 mb-2 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Avec TVR
                      </h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• &lt;5% de faux positifs/négatifs</li>
                        <li>• Analyse cohérente et reproductible</li>
                        <li>• Détection exhaustive des gaps</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Benefit 3: ASPICE Quality */}
            <div className="glass-card p-8 mb-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex-shrink-0">
                  <TrendingUp className="w-8 h-8 text-purple-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    Amélioration de la qualité ASPICE
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    TVR contribue directement à l'amélioration du niveau de maturité ASPICE en 
                    garantissant une traçabilité bidirectionnelle complète et documentée, 
                    facilitant les audits et certifications.
                  </p>
                  
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-3">Impact sur les processus ASPICE</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-foreground">SYS.2 - Analyse exigences système</p>
                          <p className="text-xs text-muted-foreground">Couverture complète vérifiée</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-foreground">SWE.1 - Analyse exigences logiciel</p>
                          <p className="text-xs text-muted-foreground">Dérivation validée automatiquement</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-foreground">SWE.4 - Vérification logiciel</p>
                          <p className="text-xs text-muted-foreground">Liens test-exigence vérifiés</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-foreground">SUP.10 - Gestion changement</p>
                          <p className="text-xs text-muted-foreground">Impact analysis facilité</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Benefit 4: Industrial Integration */}
            <div className="glass-card p-8">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex-shrink-0">
                  <Settings className="w-8 h-8 text-amber-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    Intégration potentielle dans les outils industriels
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    TVR est conçu pour s'intégrer aux workflows existants et aux outils ALM 
                    déjà déployés dans l'industrie automobile, sans bouleverser les pratiques établies.
                  </p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border text-center">
                      <p className="text-sm font-medium text-foreground">IBM DOORS</p>
                      <p className="text-xs text-muted-foreground">Plugin compatible</p>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border text-center">
                      <p className="text-sm font-medium text-foreground">Polarion</p>
                      <p className="text-xs text-muted-foreground">API REST</p>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border text-center">
                      <p className="text-sm font-medium text-foreground">Jama Connect</p>
                      <p className="text-xs text-muted-foreground">Intégration native</p>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border text-center">
                      <p className="text-sm font-medium text-foreground">codeBeamer</p>
                      <p className="text-xs text-muted-foreground">Extension custom</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Limitations Section */}
      <section className="py-16 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-red-500/20">
                <AlertTriangle className="w-6 h-6 text-red-400" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Limitations et Défis
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Limitation 1: Data Dependency */}
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Database className="w-6 h-6 text-amber-400" />
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Dépendance aux données
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  La qualité des résultats de TVR dépend directement de la qualité et de 
                  la quantité des exemples annotés dans la base de connaissances.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400">•</span>
                    Nécessite un dataset d'entraînement représentatif
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400">•</span>
                    Annotation initiale coûteuse en temps expert
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400">•</span>
                    Biais potentiels si les exemples sont déséquilibrés
                  </li>
                </ul>
                
                <InfoBlock type="tip" className="mt-4">
                  <strong>Mitigation :</strong> Commencer avec un sous-ensemble représentatif 
                  et enrichir progressivement la base avec les validations humaines.
                </InfoBlock>
              </div>
              
              {/* Limitation 2: Retrieval Tuning */}
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-red-400" />
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Tuning du retrieval
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Le choix du modèle d'embedding et des hyperparamètres de recherche 
                  influence significativement les performances du système.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">•</span>
                    Paramètre K (nombre d'exemples) à calibrer
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">•</span>
                    Seuil de similarité à ajuster par domaine
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400">•</span>
                    Possible sur-fitting sur certains patterns
                  </li>
                </ul>
                
                <InfoBlock type="tip" className="mt-4">
                  <strong>Mitigation :</strong> Validation croisée régulière et monitoring 
                  des métriques de performance sur des jeux de test.
                </InfoBlock>
              </div>
              
              {/* Limitation 3: Domain Generalization */}
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <RefreshCw className="w-6 h-6 text-purple-400" />
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Généralisation à d'autres domaines
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  TVR est optimisé pour le domaine automobile. Son application à 
                  d'autres industries nécessite une adaptation significative.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400">•</span>
                    Vocabulaire métier différent (aéro, médical...)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400">•</span>
                    Normes et standards spécifiques
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400">•</span>
                    Structures d'exigences variées
                  </li>
                </ul>
                
                <InfoBlock type="tip" className="mt-4">
                  <strong>Mitigation :</strong> Architecture modulaire permettant de 
                  substituer la base de connaissances selon le domaine cible.
                </InfoBlock>
              </div>
              
              {/* Limitation 4: LLM Limitations */}
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Brain className="w-6 h-6 text-blue-400" />
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Limites inhérentes aux LLMs
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Les LLMs, malgré leurs capacités, présentent des limitations 
                  qu'il convient de prendre en compte.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400">•</span>
                    Hallucinations possibles (justifications incorrectes)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400">•</span>
                    Sensibilité au wording du prompt
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400">•</span>
                    Coût computationnel (cloud/GPU)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400">•</span>
                    Questions de confidentialité des données
                  </li>
                </ul>
                
                <InfoBlock type="tip" className="mt-4">
                  <strong>Mitigation :</strong> Validation humaine des cas limites, 
                  utilisation de modèles on-premise si requis.
                </InfoBlock>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Balance Summary */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card p-8">
              <h2 className="font-display text-2xl font-bold text-foreground mb-6 text-center">
                Bilan : Une technologie prometteuse
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-emerald-400 mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Points forts
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Zap className="w-4 h-4 text-emerald-400 mt-0.5" />
                      Automatisation massive des tâches de vérification
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Zap className="w-4 h-4 text-emerald-400 mt-0.5" />
                      Amélioration mesurable de la qualité
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Zap className="w-4 h-4 text-emerald-400 mt-0.5" />
                      ROI démontrable sur les projets complexes
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Zap className="w-4 h-4 text-emerald-400 mt-0.5" />
                      Facilitation des audits ASPICE/ISO
                    </li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-amber-400 mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Points d'attention
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Settings className="w-4 h-4 text-amber-400 mt-0.5" />
                      Investissement initial en données et calibration
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Settings className="w-4 h-4 text-amber-400 mt-0.5" />
                      Nécessité d'expertise IA pour le déploiement
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Settings className="w-4 h-4 text-amber-400 mt-0.5" />
                      Validation humaine toujours nécessaire
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Settings className="w-4 h-4 text-amber-400 mt-0.5" />
                      Adaptation requise par organisation
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 p-4 rounded-lg bg-primary/10 border border-primary/30 text-center">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-primary">Conclusion :</strong> TVR représente une avancée 
                  significative dans l'automatisation de la traçabilité. Ses bénéfices dépassent 
                  largement ses limitations, à condition d'être déployé avec méthode et 
                  accompagné par une expertise appropriée.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Benefits;
