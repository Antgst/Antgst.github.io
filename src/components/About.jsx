import { motion } from "motion/react";

export default function About() {
  return (
    <section className="section about-section" id="parcours">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <p className="eyebrow">Parcours</p>
        <h2>Un profil dev orienté produit et utilisateurs.</h2>
      </motion.div>

      <motion.div
        className="about-card"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
      >
        <p>
          Titulaire du titre professionnel Développeur web et web mobile
          (RNCP niveau 5) depuis novembre 2026, avec les félicitations du jury.
          Je termine un stage full-stack chez OKWIND en décembre 2026, au sein
          d'une équipe qui travaille avec des tickets, des revues de code,
          des tests et des pipelines d'intégration continue.
        </p>

        <p>
          Après plus de 15 ans dans la grande distribution, jusqu'au poste de directeur
          adjoint, j'apporte au développement une expérience du management,
          de la priorisation et des besoins métier. Je développe aussi KERNO,
          un projet SaaS B2B qui relie ces deux parcours.
        </p>

        <div className="about-pill-row" aria-label="Angles forts du parcours">
          <span>Frontend</span>
          <span>Backend</span>
          <span>UX produit</span>
          <span>Vision utilisateur</span>
        </div>
      </motion.div>
    </section>
  );
}
