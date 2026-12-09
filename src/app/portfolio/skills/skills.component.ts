import { Component } from '@angular/core';

@Component({ selector: 'app-skills', templateUrl: './skills.component.html', styleUrls: ['./skills.component.css'] })
export class SkillsComponent {
  readonly groups = [
    { title: 'Frontend', description: 'Building responsive and interactive user interfaces.', mark: 'code', tools: [{ name: 'Angular', icon: 'angularjs/angularjs-original' }, { name: 'TypeScript', icon: 'typescript/typescript-original' }, { name: 'JavaScript', icon: 'javascript/javascript-original' }, { name: 'RxJS', icon: 'rxjs/rxjs-original' }, { name: 'Bootstrap', icon: 'bootstrap/bootstrap-original' }] },
    { title: 'Backend', description: 'Developing secure and scalable server-side applications and APIs.', mark: 'server', tools: [{ name: 'Node.js', icon: 'nodejs/nodejs-original' }, { name: 'Express', icon: 'express/express-original' }, { name: 'MongoDB', icon: 'mongodb/mongodb-original' }, { name: 'REST API', icon: '' }] },
    { title: 'Database', description: 'Designing and managing application data efficiently.', mark: 'database', tools: [{ name: 'MongoDB', icon: 'mongodb/mongodb-original' }, { name: 'MySQL', icon: 'mysql/mysql-original' }, { name: 'SQL Server', icon: 'microsoftsqlserver/microsoftsqlserver-plain' }] },
    { title: 'Mobile Development', description: 'Building hybrid Android apps using web technologies.', mark: 'phone', tools: [{ name: 'Ionic', icon: 'ionic/ionic-original' }, { name: 'Capacitor', icon: 'capacitor/capacitor-original' }, { name: 'Android', icon: 'android/android-original' }] },
    { title: 'Tools & Workflow', description: 'Development, version control, CI/CD and collaboration.', mark: 'gear', tools: [{ name: 'Git', icon: 'git/git-original' }, { name: 'GitHub', icon: 'github/github-original' }, { name: 'VS Code', icon: 'vscode/vscode-original' }, { name: 'Postman', icon: 'postman/postman-original' }] }
  ];
  iconFailed(event: Event): void { (event.target as HTMLImageElement).style.display = 'none'; }
}
