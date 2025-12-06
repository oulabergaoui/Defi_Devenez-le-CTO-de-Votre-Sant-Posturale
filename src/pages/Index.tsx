import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FeatureCard } from "@/components/common/FeatureCard";
import { InfoBlock } from "@/components/common/InfoBlock";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Brain,
  Network,
  Shield,
  Zap,
  Target,
  GitBranch,
  Car,
  Cpu,
  Database,
} from "lucide-react";

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1s" }} />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
              <Cpu className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Intelligence Artificielle & Ingénierie Système</span>
            </div>
            
            {/* Title */}
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              TVR — Vers une{" "}
              <span className="gradient-text">Traçabilité Automatisée</span>{" "}
              des Exigences Automobiles
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Exploration de l'IA appliquée à l'ingénierie système et à la traçabilité
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Button asChild variant="hero" size="xl">
                <Link to="/traceability">
                  Explorer la plateforme
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="glass" size="xl">
                <Link to="/tvr-method">
                  Découvrir TVR
                </Link>
              </Button>
            </div>
          </div>
          
          {/* Hero Visual */}
          <div className="mt-16 relative animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="glass-card p-8 max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* AI Visual */}
                <div className="flex-1 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center animate-float">
                      <Brain className="w-16 h-16 text-primary" />
                    </div>
                    <div className="absolute -top-4 -right-4 w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-accent" />
                    </div>
                  </div>
                </div>
                
                {/* Connector */}
                <div className="hidden md:flex items-center">
                  <div className="w-20 h-0.5 bg-gradient-to-r from-primary to-accent" />
                  <Network className="w-6 h-6 text-primary mx-2" />
                  <div className="w-20 h-0.5 bg-gradient-to-r from-accent to-primary" />
                </div>
                
                {/* Auto Visual */}
                <div className="flex-1 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-accent/30 to-primary/30 flex items-center justify-center animate-float" style={{ animationDelay: "0.5s" }}>
                      <Car className="w-16 h-16 text-accent" />
                    </div>
                    <div className="absolute -bottom-4 -left-4 w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Matters Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Importance"
            title="Pourquoi ce sujet est important ?"
            description="La traçabilité des exigences est au cœur de la qualité et de la sécurité des systèmes automobiles modernes."
          />
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon={Shield}
              title="Sécurité Critique"
              description="Dans l'industrie automobile, une exigence mal tracée peut entraîner des défaillances système mettant en danger la vie des utilisateurs."
              variant="glass"
            />
            <FeatureCard
              icon={Target}
              title="Conformité Normative"
              description="Les normes ISO 26262 et ASPICE exigent une traçabilité complète et vérifiable à chaque niveau de développement."
              variant="glass"
            />
            <FeatureCard
              icon={Zap}
              title="Efficacité Ingénierie"
              description="L'automatisation par IA permet de réduire significativement le temps consacré aux tâches de vérification manuelles."
              variant="glass"
            />
          </div>
        </div>
      </section>

      {/* Concept Overview Section */}
      <section className="py-24 bg-gradient-to-b from-background via-card/30 to-background">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Concept"
            title="Le Concept TVR"
            description="Traceability Validation and Recovery : une approche innovante pour automatiser la vérification des liens de traçabilité."
          />
          
          <div className="mt-12 max-w-4xl mx-auto">
            <div className="glass-card p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Database className="w-5 h-5 text-primary" />
                    Validation Intelligente
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    TVR utilise les Large Language Models (LLMs) combinés à la technique 
                    de Retrieval-Augmented Generation (RAG) pour analyser et valider 
                    automatiquement les liens entre exigences système.
                  </p>
                  <InfoBlock type="tip" title="Innovation clé">
                    Le RAG permet d'améliorer la précision des LLMs en leur fournissant 
                    des exemples pertinents extraits d'une base de connaissances.
                  </InfoBlock>
                </div>
                
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                    <GitBranch className="w-5 h-5 text-accent" />
                    Recovery Automatique
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    Lorsqu'un lien de traçabilité est identifié comme invalide ou manquant, 
                    TVR peut suggérer des corrections ou proposer des liens alternatifs 
                    basés sur l'analyse sémantique.
                  </p>
                  <InfoBlock type="success" title="Gain de temps">
                    Réduction jusqu'à 70% du temps de vérification manuelle des exigences.
                  </InfoBlock>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Cards */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Explorer"
            title="Parcourir la Documentation"
            description="Découvrez en détail chaque aspect de la méthode TVR et de son application dans l'industrie automobile."
          />
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link to="/traceability" className="group">
              <div className="glass-card p-6 h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 w-fit mb-4">
                  <Network className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  Traçabilité Automobile
                </h3>
                <p className="text-muted-foreground text-sm">
                  Comprendre les enjeux et défis de la traçabilité dans l'industrie automobile.
                </p>
              </div>
            </Link>
            
            <Link to="/llm-rag" className="group">
              <div className="glass-card p-6 h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 w-fit mb-4">
                  <Brain className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  LLM & RAG
                </h3>
                <p className="text-muted-foreground text-sm">
                  Explorer les technologies d'IA qui alimentent la méthode TVR.
                </p>
              </div>
            </Link>
            
            <Link to="/tvr-method" className="group">
              <div className="glass-card p-6 h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 w-fit mb-4">
                  <Cpu className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  Méthode TVR
                </h3>
                <p className="text-muted-foreground text-sm">
                  Découvrir le pipeline complet et son fonctionnement détaillé.
                </p>
              </div>
            </Link>
            
            <Link to="/use-cases" className="group">
              <div className="glass-card p-6 h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 w-fit mb-4">
                  <Car className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  Cas d'Usage
                </h3>
                <p className="text-muted-foreground text-sm">
                  Applications concrètes dans des scénarios automobiles réels.
                </p>
              </div>
            </Link>
            
            <Link to="/benefits" className="group">
              <div className="glass-card p-6 h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 w-fit mb-4">
                  <Target className="w-6 h-6 text-amber-400" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  Avantages & Limites
                </h3>
                <p className="text-muted-foreground text-sm">
                  Analyse objective du potentiel et des contraintes de TVR.
                </p>
              </div>
            </Link>
            
            <Link to="/future" className="group">
              <div className="glass-card p-6 h-full hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <div className="p-3 rounded-xl bg-gradient-to-br from-rose-500/20 to-red-500/20 w-fit mb-4">
                  <Zap className="w-6 h-6 text-rose-400" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  Vision Future
                </h3>
                <p className="text-muted-foreground text-sm">
                  Perspectives d'évolution et intégrations futures de TVR.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
