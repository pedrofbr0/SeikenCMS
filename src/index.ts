const publicActions = [
  'api::project.project.find',
  'api::project.project.findOne',
  'api::experience.experience.find',
  'api::experience.experience.findOne',
  'api::skill.skill.find',
  'api::skill.skill.findOne',
  'api::profile.profile.find'
]

const seedProject = {
  title: 'Interiores contemporâneos',
  slug: 'interiores-contemporaneos',
  shortDescription:
    'Render demonstrativo para validar a vitrine de portfólio com materialidade, iluminação quente e linguagem industrial sofisticada.',
  fullDescription:
    'Projeto demonstrativo criado para iniciar o CMS com uma referência de cadastro. Substitua este conteúdo pelos projetos reais do Lucas, adicionando imagens, softwares utilizados, serviços executados, setor, cliente e destaques técnicos.',
  category: 'interiores',
  client: 'Conteúdo demonstrativo',
  sector: 'Arquitetura e interiores',
  year: '2026',
  softwareUsed: ['SketchUp', 'Lumion', 'Adobe Photoshop'],
  servicesProvided: ['Modelagem 3D', 'Renderização', 'Interiores'],
  highlights: ['Iluminação quente indireta', 'Materiais industriais premium', 'Composição visual para apresentação'],
  featured: true,
  order: 1,
  seoTitle: 'Interiores contemporâneos - Lucas Rodrigues',
  seoDescription: 'Projeto demonstrativo de modelagem 3D e renderização arquitetônica para portfólio CAD/BIM.'
}

export default {
  register() {},

  async bootstrap({ strapi }) {
    if (process.env.STRAPI_AUTO_SEED !== 'true') return

    await enablePublicReadPermissions(strapi)
    await seedProfile(strapi)
    await seedExperience(strapi)
    await seedSkills(strapi)
    await seedProjects(strapi)
  }
}

async function enablePublicReadPermissions(strapi) {
  const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
    where: { type: 'public' }
  })

  if (!publicRole) return

  for (const action of publicActions) {
    const existing = await strapi.db.query('plugin::users-permissions.permission').findOne({
      where: {
        action,
        role: publicRole.id
      }
    })

    if (existing) {
      await strapi.db.query('plugin::users-permissions.permission').update({
        where: { id: existing.id },
        data: { enabled: true }
      })
      continue
    }

    await strapi.db.query('plugin::users-permissions.permission').create({
      data: {
        action,
        role: publicRole.id,
        enabled: true
      }
    })
  }
}

async function seedProfile(strapi) {
  const existing = await strapi.documents('api::profile.profile').findFirst()
  if (existing) return

  await strapi.documents('api::profile.profile').create({
    data: {
      name: 'Lucas Rodrigues',
      headline: 'Desenhista Cadista | Projetista CAD/BIM | Modelagem 3D e Renderização',
      professionalSummary:
        'Desenhista Cadista com mais de 10 anos de experiência em desenho técnico, projetos arquitetônicos, modelagem 3D e renderização. Atua no desenvolvimento de pranchas técnicas, levantamento e medição in loco, apoio a reformas, restauro, interiores, paisagismo e ambientes industriais, com foco em precisão técnica, organização e qualidade visual para apresentação e documentação de projetos.',
      phone: '[Telefone]',
      email: null,
      location: '[Cidade, UF]',
      linkedin: '[LinkedIn]',
      portfolioUrl: '[Portfólio]',
      whatsapp: '[Telefone]'
    },
    status: 'published'
  })
}

async function seedExperience(strapi) {
  const existing = await strapi.documents('api::experience.experience').findMany({ limit: 1 })
  if (existing.length) return

  await strapi.documents('api::experience.experience').create({
    data: {
      company: 'APE Arquitetura',
      role: 'Assistente de Arquiteto / Desenhista Cadista',
      startDate: '2015',
      current: true,
      description:
        'Apoio ao desenvolvimento de projetos arquitetônicos, reformas, restauros, interiores, paisagismo e ambientes industriais, da leitura técnica à preparação de documentação e apresentações visuais.',
      responsibilities: [
        'Levantamentos e medições in loco',
        'Elaboração e atualização de desenhos técnicos',
        'Desenvolvimento de pranchas arquitetônicas',
        'Modelagem 3D e renderização',
        'Apoio em projetos de interiores, paisagismo e ambientes industriais',
        'Organização de arquivos técnicos, revisão visual e preparação para impressão ou plotagem',
        'Prestação de serviços para Longping, ProGime, Bestway, Qualitest, Agrality, Topnutri, Agripar e Bayer'
      ]
    },
    status: 'published'
  })
}

async function seedSkills(strapi) {
  const existing = await strapi.documents('api::skill.skill').findMany({ limit: 1 })
  if (existing.length) return

  const skills = [
    ['AutoCAD', 'Software', 'Desenho técnico', 'drafting-compass'],
    ['Revit', 'Software', 'CAD/BIM', 'layers-3'],
    ['SketchUp', 'Software', 'Modelagem 3D', 'box'],
    ['Lumion', 'Software', 'Renderização', 'image'],
    ['Adobe Photoshop', 'Software', 'Pós-produção', 'pen-line']
  ]

  for (const [name, category, level, icon] of skills) {
    await strapi.documents('api::skill.skill').create({
      data: { name, category, level, icon },
      status: 'published'
    })
  }
}

async function seedProjects(strapi) {
  const existing = await strapi.documents('api::project.project').findMany({ limit: 1 })
  if (existing.length) return

  await strapi.documents('api::project.project').create({
    data: seedProject,
    status: 'published'
  })
}
