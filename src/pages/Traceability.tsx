import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FeatureCard } from "@/components/common/FeatureCard";
import { InfoBlock } from "@/components/common/InfoBlock";
import { DiagramBox, DiagramArrow } from "@/components/common/DiagramBox";
import { CodeBlock } from "@/components/common/CodeBlock";
import {
  Network,
  FileText,
  AlertTriangle,
  Shield,
  Cpu,
  ArrowRight,
  Database,
  Link2,
  CheckCircle,
  XCircle,
  Car,
  Settings,
  Radio,
} from "lucide-react";

const Traceability = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeader
            badge="Fondamentaux"
            title="Comprendre la Traçabilité dans l'Automobile"
            description="La traçabilité des exigences est un pilier fondamental de l'ingénierie système automobile, garantissant la qualité et la sécurité des véhicules modernes."
          />
        </div>
      </section>

      {/* Section 1: What is Traceability */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/20">
                <Network className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Qu'est-ce que la traçabilité ?
              </h2>
            </div>
            
            <div className="prose prose-invert max-w-none">
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                La <strong className="text-foreground">traçabilité des exigences</strong> est la capacité 
                de suivre une exigence tout au long de son cycle de vie, depuis sa source originale 
                jusqu'à son implémentation finale et ses tests de validation.
              </p>
              
              <div className="glass-card p-6 mb-8">
                <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                  Définition formelle
                </h3>
                <blockquote className="border-l-4 border-primary pl-4 text-muted-foreground italic">
                  "La traçabilité est l'association identifiable entre entités, telles que les exigences, 
                  les éléments de conception, et les cas de test, permettant de comprendre l'origine, 
                  la justification et l'impact de chaque élément."
                </blockquote>
                <p className="text-sm text-muted-foreground mt-2">
                  — Adapté de IEEE 830-1998
                </p>
              </div>
            </div>
            
            {/* Traceability Chain Diagram */}
            <div className="glass-card p-8 mb-8">
              <h3 className="font-display text-lg font-semibold text-foreground mb-6 text-center">
                Chaîne de Traçabilité Typique
              </h3>
              <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4">
                <DiagramBox label="Besoin Client" sublabel="Niveau 0" variant="muted" />
                <DiagramArrow direction="right" />
                <DiagramBox label="Exigence Système" sublabel="SYS-REQ" variant="primary" />
                <DiagramArrow direction="right" />
                <DiagramBox label="Exigence Logiciel" sublabel="SW-REQ" variant="accent" />
                <DiagramArrow direction="right" />
                <DiagramBox label="Design / Code" sublabel="Implémentation" variant="secondary" />
                <DiagramArrow direction="right" />
                <DiagramBox label="Test" sublabel="Validation" variant="muted" />
              </div>
            </div>
            
            <InfoBlock type="info" title="Traçabilité bidirectionnelle">
              La traçabilité doit être <strong>bidirectionnelle</strong> : on doit pouvoir remonter 
              d'un test vers l'exigence source (backward) et descendre d'une exigence vers ses 
              implémentations (forward).
            </InfoBlock>
          </div>
        </div>
      </section>

      {/* Section 2: Concrete Examples */}
      <section className="py-16 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-accent/20">
                <FileText className="w-5 h-5 text-accent" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Exemples Concrets
              </h2>
            </div>
            
            <p className="text-muted-foreground mb-8">
              Voici des exemples typiques de liens de traçabilité dans un système automobile.
            </p>
            
            <div className="space-y-6">
              {/* Example 1: DTC */}
              <div className="glass-card p-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-red-500/20 flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                      Codes de Défaut Diagnostic (DTC)
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Les DTCs (Diagnostic Trouble Codes) sont des codes standardisés utilisés 
                      pour identifier les défaillances système.
                    </p>
                    <CodeBlock title="Exemple de lien DTC" language="text">
{`Exigence SYS-DIAG-042:
"Le système doit générer le DTC P0300 en cas de 
détection de ratés d'allumage multiples."

↓ Tracé vers ↓

Code ECU (engine_control.c):
if (misfire_count > THRESHOLD) {
    set_dtc(DTC_P0300_RANDOM_MISFIRE);
}`}
                    </CodeBlock>
                  </div>
                </div>
              </div>
              
              {/* Example 2: CAN Messages */}
              <div className="glass-card p-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-blue-500/20 flex-shrink-0">
                    <Radio className="w-5 h-5 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                      Messages Réseau CAN
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Les communications entre ECUs passent par le bus CAN et doivent être tracées.
                    </p>
                    <CodeBlock title="Exemple de message CAN" language="text">
{`Exigence COM-NET-015:
"L'ECU Moteur doit transmettre la vitesse véhicule 
via le message CAN ID 0x123 toutes les 10ms."

↓ Tracé vers ↓

Signal DB (vehicle_speed.dbc):
BO_ 291 VehicleSpeed: 8 ECU_Engine
 SG_ Speed : 0|16@1+ (0.01,0) [0|655.35] "km/h"`}
                    </CodeBlock>
                  </div>
                </div>
              </div>
              
              {/* Example 3: ECU Requirements */}
              <div className="glass-card p-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-emerald-500/20 flex-shrink-0">
                    <Cpu className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                      Exigences ECU (Electronic Control Unit)
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Chaque ECU a des exigences spécifiques qui doivent être tracées vers 
                      l'architecture système.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                        <h4 className="font-semibold text-sm text-foreground mb-2">ECU Moteur</h4>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          <li>• Contrôle injection</li>
                          <li>• Gestion allumage</li>
                          <li>• Diagnostic OBD-II</li>
                        </ul>
                      </div>
                      <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                        <h4 className="font-semibold text-sm text-foreground mb-2">ECU Freinage</h4>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          <li>• ABS/ESP</li>
                          <li>• Répartition freinage</li>
                          <li>• Assistance urgence</li>
                        </ul>
                      </div>
                      <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                        <h4 className="font-semibold text-sm text-foreground mb-2">ECU Carrosserie</h4>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          <li>• Éclairage</li>
                          <li>• Verrouillage</li>
                          <li>• Climatisation</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Why Traceability is Difficult */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-amber-500/20">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Pourquoi la traçabilité est-elle difficile ?
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <FeatureCard
                icon={Database}
                title="Volume de données"
                description="Un véhicule moderne peut contenir plus de 10 000 exigences système avec des milliers de liens de traçabilité à maintenir."
                variant="glass"
              />
              <FeatureCard
                icon={Settings}
                title="Évolution constante"
                description="Les exigences changent fréquemment pendant le développement, nécessitant une mise à jour continue des liens."
                variant="glass"
              />
              <FeatureCard
                icon={Link2}
                title="Liens implicites"
                description="Certains liens ne sont pas explicitement documentés mais découlent de la logique métier ou technique."
                variant="glass"
              />
              <FeatureCard
                icon={FileText}
                title="Formats hétérogènes"
                description="Les exigences proviennent de sources variées : documents Word, Excel, outils ALM, bases de données..."
                variant="glass"
              />
            </div>
            
            <InfoBlock type="warning" title="Coût de la non-traçabilité">
              L'absence de traçabilité peut coûter jusqu'à <strong>30% du budget projet</strong> en 
              retravail, corrections tardives et problèmes de conformité normative.
            </InfoBlock>
          </div>
        </div>
      </section>

      {/* Section 4: Standards */}
      <section className="py-16 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-emerald-500/20">
                <Shield className="w-5 h-5 text-emerald-400" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                Normes et Standards
              </h2>
            </div>
            
            <p className="text-muted-foreground mb-8">
              Deux normes principales encadrent la traçabilité dans l'industrie automobile.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* ISO 26262 */}
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    ISO 26262
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Norme internationale pour la sécurité fonctionnelle des systèmes 
                  électriques/électroniques automobiles.
                </p>
                
                <h4 className="font-semibold text-foreground text-sm mb-2">Exigences clés :</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    Traçabilité complète entre niveaux ASIL
                  </li>
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    Vérification des exigences de sécurité
                  </li>
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    Documentation des décisions de conception
                  </li>
                </ul>
                
                <div className="mt-4 p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <p className="text-xs text-primary">
                    <strong>ASIL</strong> : Automotive Safety Integrity Level (A → D, criticité croissante)
                  </p>
                </div>
              </div>
              
              {/* ASPICE */}
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Settings className="w-6 h-6 text-accent" />
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Automotive SPICE
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Référentiel d'évaluation des processus de développement logiciel 
                  dans l'industrie automobile.
                </p>
                
                <h4 className="font-semibold text-foreground text-sm mb-2">Processus concernés :</h4>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    SYS.2 : Analyse des exigences système
                  </li>
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    SWE.1 : Analyse des exigences logiciel
                  </li>
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    SUP.10 : Gestion du changement
                  </li>
                </ul>
                
                <div className="mt-4 p-3 rounded-lg bg-accent/10 border border-accent/20">
                  <p className="text-xs text-accent">
                    <strong>Niveau 3</strong> : Traçabilité bidirectionnelle complète requise
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <InfoBlock type="tip" title="Convergence des normes">
                ISO 26262 et ASPICE sont complémentaires : ISO 26262 définit le "quoi" 
                (les exigences de sécurité) et ASPICE définit le "comment" (les processus 
                pour y arriver).
              </InfoBlock>
            </div>
          </div>
        </div>
      </section>

      {/* ECU Architecture Diagram */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
              Architecture ECU Typique
            </h2>
            
            <div className="glass-card p-8">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                {/* Sensors */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-muted-foreground text-center mb-2">Capteurs</h4>
                  <DiagramBox label="Capteur Vitesse" variant="muted" size="sm" />
                  <DiagramBox label="Capteur Temp." variant="muted" size="sm" />
                  <DiagramBox label="Capteur O2" variant="muted" size="sm" />
                </div>
                
                <DiagramArrow direction="right" />
                
                {/* ECU */}
                <div className="col-span-1">
                  <div className="p-6 rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 border border-primary/50 text-center">
                    <Cpu className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <h4 className="font-semibold text-foreground">ECU Moteur</h4>
                    <p className="text-xs text-muted-foreground mt-1">Traitement & Diagnostic</p>
                  </div>
                </div>
                
                <DiagramArrow direction="right" />
                
                {/* Actuators */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-sm text-muted-foreground text-center mb-2">Actionneurs</h4>
                  <DiagramBox label="Injecteurs" variant="accent" size="sm" />
                  <DiagramBox label="Bobines" variant="accent" size="sm" />
                  <DiagramBox label="Papillon" variant="accent" size="sm" />
                </div>
              </div>
              
              {/* CAN Bus */}
              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex items-center justify-center gap-4">
                  <DiagramBox label="Bus CAN" sublabel="Communication" variant="primary" />
                  <span className="text-muted-foreground">←→</span>
                  <DiagramBox label="Autres ECUs" sublabel="ABS, ESP, BCM..." variant="secondary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Traceability;
