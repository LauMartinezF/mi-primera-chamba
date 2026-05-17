import { Component, signal, OnInit } from '@angular/core';
import { ApiService } from './services/api';
import { User } from './model/user.interface';
import { Post } from './model/post.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  // Signals de usuarios
  usuarios = signal<User[]>([]);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  // Signals de posts
  posts = signal<Post[]>([]);
  cargandoPosts = signal<boolean>(true);
  errorPosts = signal<string | null>(null);

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.obtenerUsuarios().subscribe({
      next: (data) => {
        this.usuarios.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar la información.');
        this.cargando.set(false);
      }
    });

    this.api.obtenerPosts().subscribe({
      next: (data) => {
        this.posts.set(data);
        this.cargandoPosts.set(false);
      },
      error: () => {
        this.errorPosts.set('No se pudieron cargar los posts.');
        this.cargandoPosts.set(false);
      }
    });
  }
}