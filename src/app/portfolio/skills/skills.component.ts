import { Component } from '@angular/core';
import { SkillCard } from './skill-card/skill-card.component';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  readonly skillGroups: ReadonlyArray<{ title: string; icon: string; description?: string; anchor?: string; featured?: boolean; skills: SkillCard[] }> = [
    {
      title: 'Core frontend', icon: 'TS', featured: true, anchor: 'frontend',
      description: 'Primary specialization',
      skills: [
        {
          title: 'Angular',
          detail: 'Versions 12–17+: Components, Services, Routing, Reactive Forms, OnPush',
          label: 'Primary focus'
        },
        {
          title: 'TypeScript',
          detail: 'Strict Mode, Generics, Interfaces, Type Contracts, ES6+',
          label: 'Strict typing'
        },
        {
          title: 'JavaScript',
          detail: 'Modern ES6+, Asynchronous Promises, Web APIs, DOM Optimization',
          label: 'Foundation'
        }
      ]
    },
    {
      title: 'Android & mobile', icon: 'APK', featured: true, anchor: 'mobile',
      description: 'Cross-platform development',
      skills: [
        {
          title: 'Ionic Framework',
          detail: 'Cross-platform UI components, gesture navigation, pull-to-refresh'
        },
        {
          title: 'Android Development',
          detail: 'Capacitor bridge, Android Studio, APK compilation, hardware plugins'
        }
      ]
    },
    {
      title: 'Web UI', icon: 'CSS',
      skills: [
        {
          title: 'HTML5',
          detail: 'Semantic structure, ARIA accessibility landmarks, SEO markup'
        },
        {
          title: 'CSS3 & SCSS',
          detail: 'Modular token systems, Flexbox, Grid, keyframe animations'
        },
        {
          title: 'Responsive Design',
          detail: 'Mobile-first fluid layouts, 320px to 1920px viewport fidelity'
        }
      ]
    },
    {
      title: 'Integration', icon: 'API',
      skills: [
        {
          title: 'REST APIs',
          detail: 'HTTP client services, Interceptors, OAuth 2.0 / JWT authorization'
        },
        {
          title: 'Swagger',
          detail: 'API schema exploration, endpoint contract testing, Postman mocks'
        }
      ]
    },
    {
      title: 'Dev & QA', icon: 'GIT',
      skills: [
        {
          title: 'Git',
          detail: 'Branching strategies, interactive rebase, clean commit hygiene'
        },
        {
          title: 'GitHub',
          detail: 'Pull requests, collaborative code reviews, repository management'
        },
        {
          title: 'CI / CD',
          detail: 'Azure DevOps build pipelines, automated staging deployments, Vercel Edge'
        }
      ]
    },
    {
      title: 'Data', icon: 'SQL',
      skills: [
        {
          title: 'MySQL',
          detail: 'Relational schemas, query optimization, foreign key relations'
        },
        {
          title: 'SQL Server',
          detail: 'Enterprise table indexing, stored procedures, data integrity'
        }
      ]
    }
  ];
}
