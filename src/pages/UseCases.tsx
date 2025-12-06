import { Layout } from "@/components/layout/Layout";
import { SectionHeader } from "@/components/common/SectionHeader";
import { InfoBlock } from "@/components/common/InfoBlock";
import { DiagramBox, DiagramArrow } from "@/components/common/DiagramBox";
import { CodeBlock } from "@/components/common/CodeBlock";
import {
  Car,
  AlertTriangle,
  Radio,
  Cpu,
  Thermometer,
  CheckCircle,
  XCircle,
  ArrowRight,
  Search,
  Brain,
  Wrench,
  FileText,
} from "lucide-react";

const UseCases = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeader
            badge="Applications Pratiques"
            title="Cas d'Usage Automobile"
            description="Découvrez comment TVR aide les ingénieurs automobiles à travers des scénarios concrets de diagnostic et de traçabilité."
          />
        </div>
      </section>

      {/* Use Case 1: ECU Communication Loss */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="glass-card p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-red-500/20">
                  <Radio className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    Cas 1 : Perte de Communication ECU
                  </h2>
                  <p className="text-muted-foreground">DTC U0100 - Lost Communication with ECM</p>
                </div>
              </div>
              
              {/* Scenario Description */}
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-3">Contexte du scénario</h3>
                <p className="text-muted-foreground mb-4">
                  Le véhicule génère un code défaut <strong className="text-foreground">U0100</strong> 
                  indiquant une perte de communication avec l'ECU moteur (ECM). L'ingénieur doit 
                  identifier quelles exigences système et logiciel sont impactées.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
                    <p className="text-sm font-semibold text-red-400 mb-1">Symptôme</p>
                    <p className="text-sm text-muted-foreground">
                      Voyant moteur allumé, mode dégradé activé
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30">
                    <p className="text-sm font-semibold text-amber-400 mb-1">Impact</p>
                    <p className="text-sm text-muted-foreground">
                      Fonctions de gestion moteur limitées
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
                    <p className="text-sm font-semibold text-blue-400 mb-1">Urgence</p>
                    <p className="text-sm text-muted-foreground">
                      Diagnostic prioritaire requis
                    </p>
                  </div>
                </div>
              </div>
              
              {/* TVR Analysis Flow */}
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-4">Analyse TVR</h3>
                
                <div className="space-y-6">
                  {/* Step 1 */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-primary-foreground">1</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground mb-2">
                        Identification des exigences liées au DTC U0100
                      </p>
                      <CodeBlock title="Requête TVR">
{`Recherche: Exigences liées à "communication CAN" 
           + "ECM" + "diagnostic U0xxx"

Résultats:
→ SYS-COM-015: "Communication ECM via CAN"
→ SYS-DIAG-042: "Détection perte communication"
→ SW-COM-023: "Timeout message CAN"
→ SW-DIAG-088: "Génération DTC U0100"`}
                      </CodeBlock>
                    </div>
                  </div>
                  
                  {/* Step 2 */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-primary-foreground">2</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground mb-2">
                        Validation de la chaîne de traçabilité
                      </p>
                      <div className="glass-card p-4">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <DiagramBox label="SYS-COM-015" variant="primary" size="sm" />
                          <ArrowRight className="w-4 h-4 text-primary" />
                          <DiagramBox label="SW-COM-023" variant="accent" size="sm" />
                          <ArrowRight className="w-4 h-4 text-primary" />
                          <DiagramBox label="SW-DIAG-088" variant="accent" size="sm" />
                          <CheckCircle className="w-5 h-5 text-emerald-400 ml-2" />
                          <span className="text-emerald-400">Chaîne valide</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Step 3 */}
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-background" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground mb-2">
                        Rapport TVR pour l'ingénieur
                      </p>
                      <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                        <p className="text-sm text-muted-foreground">
                          <strong className="text-emerald-400">Résultat :</strong> Toutes les exigences 
                          liées au DTC U0100 sont correctement tracées. Le défaut est couvert par 
                          les exigences SW-COM-023 (détection timeout) et SW-DIAG-088 (génération DTC).
                          <br /><br />
                          <strong className="text-emerald-400">Action recommandée :</strong> Vérifier 
                          le câblage CAN et les résistances de terminaison.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Case 2: Sensor Data Inconsistency */}
      <section className="py-16 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="glass-card p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-amber-500/20">
                  <Thermometer className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    Cas 2 : Données Capteur Incohérentes
                  </h2>
                  <p className="text-muted-foreground">DTC P0115 - Engine Coolant Temperature Sensor Circuit</p>
                </div>
              </div>
              
              {/* Scenario */}
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-3">Contexte du scénario</h3>
                <p className="text-muted-foreground mb-4">
                  Le capteur de température moteur envoie des valeurs incohérentes (oscillation 
                  rapide entre -40°C et +150°C). L'ingénieur doit vérifier si toutes les exigences 
                  de plausibilité sont correctement implémentées.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-3">Données capteur reçues</h4>
                    <CodeBlock title="Log CAN (extrait)">
{`[00:00:01.234] ID:0x123 Data: FF FF (-40°C)
[00:00:01.244] ID:0x123 Data: 96 00 (+150°C)
[00:00:01.254] ID:0x123 Data: FF FF (-40°C)
[00:00:01.264] ID:0x123 Data: 96 00 (+150°C)
→ Oscillation anormale détectée`}
                    </CodeBlock>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-3">Exigence de plausibilité</h4>
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border h-full">
                      <p className="text-sm text-foreground mb-2">
                        <strong>SYS-SENS-022:</strong>
                      </p>
                      <p className="text-sm text-muted-foreground">
                        "Le système doit rejeter les valeurs de température dont 
                        le gradient dépasse 10°C/seconde et déclencher un 
                        diagnostic de plausibilité."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* TVR Discovery */}
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-4">Découverte TVR : Lien manquant</h3>
                
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <XCircle className="w-5 h-5 text-red-400" />
                    <span className="font-semibold text-red-400">ALERTE : Traçabilité incomplète</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    TVR a détecté que l'exigence <strong>SYS-SENS-022</strong> n'a pas de lien 
                    vers une exigence logiciel implémentant le contrôle de gradient.
                  </p>
                </div>
                
                <div className="glass-card p-4">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Analyse de traçabilité</h4>
                  <div className="flex flex-wrap items-center gap-3">
                    <DiagramBox label="SYS-SENS-022" sublabel="Plausibilité gradient" variant="primary" size="sm" />
                    <ArrowRight className="w-4 h-4 text-red-400" />
                    <div className="px-3 py-2 rounded-lg border-2 border-dashed border-red-400 text-red-400 text-sm">
                      ? Lien manquant
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Recovery Suggestion */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Suggestion de Recovery TVR</h3>
                
                <div className="p-4 rounded-lg bg-accent/10 border border-accent/30">
                  <div className="flex items-start gap-3">
                    <Search className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-accent mb-2">
                        Exigences candidates identifiées
                      </p>
                      <div className="space-y-3">
                        <div className="p-3 rounded-lg bg-card/50 border border-border">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-foreground">SW-SENS-045</span>
                            <span className="text-xs text-emerald-400">Similarité: 0.91</span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            "Filtrage des valeurs capteur avec détection d'oscillation rapide"
                          </p>
                        </div>
                        <div className="p-3 rounded-lg bg-card/50 border border-border">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-foreground">SW-DIAG-102</span>
                            <span className="text-xs text-amber-400">Similarité: 0.76</span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            "Génération DTC sur détection anomalie capteur température"
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <InfoBlock type="success" title="Action ingénieur" className="mt-4">
                  Créer le lien SYS-SENS-022 → SW-SENS-045 et vérifier que le contrôle 
                  de gradient est bien implémenté dans le code.
                </InfoBlock>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Case 3: DTC Analysis */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="glass-card p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-purple-500/20">
                  <AlertTriangle className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    Cas 3 : Analyse de DTC Complexe
                  </h2>
                  <p className="text-muted-foreground">DTC P0300 - Random/Multiple Cylinder Misfire Detected</p>
                </div>
              </div>
              
              {/* DTC Explanation */}
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-3">Comprendre le DTC P0300</h3>
                <p className="text-muted-foreground mb-4">
                  Le code P0300 indique des ratés d'allumage aléatoires sur plusieurs cylindres. 
                  Ce DTC implique de nombreuses exigences système touchant à l'injection, 
                  l'allumage, la compression et le mélange air/carburant.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border text-center">
                    <Cpu className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs font-medium text-foreground">ECU Moteur</p>
                    <p className="text-xs text-muted-foreground">Contrôle principal</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border text-center">
                    <Wrench className="w-6 h-6 mx-auto mb-2 text-accent" />
                    <p className="text-xs font-medium text-foreground">Injection</p>
                    <p className="text-xs text-muted-foreground">Timing & quantité</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border text-center">
                    <Radio className="w-6 h-6 mx-auto mb-2 text-amber-400" />
                    <p className="text-xs font-medium text-foreground">Allumage</p>
                    <p className="text-xs text-muted-foreground">Bobines & bougies</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border text-center">
                    <Thermometer className="w-6 h-6 mx-auto mb-2 text-red-400" />
                    <p className="text-xs font-medium text-foreground">Capteurs</p>
                    <p className="text-xs text-muted-foreground">CKP, CMP, MAF</p>
                  </div>
                </div>
              </div>
              
              {/* TVR Mapping */}
              <div className="mb-8">
                <h3 className="font-semibold text-foreground mb-4">Cartographie TVR des exigences</h3>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-muted-foreground font-medium">Exigence Système</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-medium">Exigences Logiciel Liées</th>
                        <th className="text-center py-3 px-4 text-muted-foreground font-medium">Statut TVR</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4">
                          <span className="text-foreground font-medium">SYS-IGN-001</span>
                          <p className="text-xs text-muted-foreground">Contrôle allumage</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-accent">SW-IGN-012, SW-IGN-015</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <CheckCircle className="w-5 h-5 text-emerald-400 mx-auto" />
                        </td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4">
                          <span className="text-foreground font-medium">SYS-INJ-003</span>
                          <p className="text-xs text-muted-foreground">Timing injection</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-accent">SW-INJ-021, SW-INJ-022</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <CheckCircle className="w-5 h-5 text-emerald-400 mx-auto" />
                        </td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4">
                          <span className="text-foreground font-medium">SYS-DIAG-015</span>
                          <p className="text-xs text-muted-foreground">Détection misfire</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-red-400">Lien manquant</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <XCircle className="w-5 h-5 text-red-400 mx-auto" />
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4">
                          <span className="text-foreground font-medium">SYS-SENS-008</span>
                          <p className="text-xs text-muted-foreground">Lecture capteur CKP</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-accent">SW-SENS-031</span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <CheckCircle className="w-5 h-5 text-emerald-400 mx-auto" />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              
              {/* Engineer Workflow */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Comment TVR aide l'ingénieur</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">1. Vue globale</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      TVR fournit instantanément la liste complète des exigences 
                      impactées par le DTC P0300.
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <Search className="w-5 h-5 text-accent" />
                      <span className="font-medium text-foreground">2. Détection gaps</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Identification automatique des exigences non tracées 
                      ou des liens incohérents.
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="w-5 h-5 text-purple-400" />
                      <span className="font-medium text-foreground">3. Suggestions</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Recommandations intelligentes pour compléter 
                      la traçabilité manquante.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Summary */}
      <section className="py-16 bg-gradient-to-b from-background via-card/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-2xl font-bold text-foreground mb-4">
              TVR : Un assistant indispensable
            </h2>
            <p className="text-muted-foreground mb-8">
              Dans chacun de ces cas d'usage, TVR permet aux ingénieurs de gagner 
              un temps précieux en automatisant l'analyse de traçabilité et en 
              identifiant proactivement les problèmes potentiels.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="glass-card px-6 py-4">
                <p className="text-2xl font-bold text-primary">70%</p>
                <p className="text-sm text-muted-foreground">Réduction temps d'analyse</p>
              </div>
              <div className="glass-card px-6 py-4">
                <p className="text-2xl font-bold text-accent">95%</p>
                <p className="text-sm text-muted-foreground">Précision détection gaps</p>
              </div>
              <div className="glass-card px-6 py-4">
                <p className="text-2xl font-bold text-emerald-400">3x</p>
                <p className="text-sm text-muted-foreground">Productivité ingénieur</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default UseCases;
