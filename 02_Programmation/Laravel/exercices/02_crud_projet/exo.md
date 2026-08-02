# Exercice — Projet CRUD : bibliothèque numérique

*Sujet 1 de `Epreuve/G18` (sur 3 proposés — GED et location de véhicules suivent le même
schéma : migration → modèle → contrôleur → routes → vues).*

## Énoncé

Créez une application Laravel de gestion des livres d'une bibliothèque numérique.

**Contraintes :**
- Chaque livre a un titre, un auteur, une année de publication, et un statut (`disponible` ou
  `emprunte`).
- L'utilisateur peut ajouter, modifier, supprimer un livre, et voir la liste complète.
- Toutes les données saisies doivent être validées.
- Un message de succès s'affiche après chaque action.
- La liste affiche un badge coloré selon le statut du livre.
- *(Bonus)* Un filtre permet d'afficher uniquement les livres disponibles ou empruntés.

## Corrigé

### 1. Migration

```php
// database/migrations/xxxx_create_livres_table.php
Schema::create('livres', function (Blueprint $table) {
    $table->id();
    $table->string('titre');
    $table->string('auteur');
    $table->year('annee_publication');
    $table->enum('statut', ['disponible', 'emprunte'])->default('disponible');
    $table->timestamps();
});
```

### 2. Modèle

```php
// app/Models/Livre.php
class Livre extends Model
{
    protected $fillable = ['titre', 'auteur', 'annee_publication', 'statut'];
}
```

### 3. Contrôleur (CRUD complet)

```php
// app/Http/Controllers/LivreController.php
class LivreController extends Controller
{
    public function index(Request $request)
    {
        $query = Livre::query();
        if ($request->filled('statut')) {           // filtre bonus
            $query->where('statut', $request->statut);
        }
        $livres = $query->latest()->get();
        return view('livres.index', compact('livres'));
    }

    public function create()
    {
        return view('livres.create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'titre'             => 'required|string|max:255',
            'auteur'            => 'required|string|max:255',
            'annee_publication' => 'required|integer|min:1000|max:' . date('Y'),
            'statut'            => 'required|in:disponible,emprunte',
        ]);
        Livre::create($data);
        return redirect()->route('livres.index')->with('success', 'Livre ajouté avec succès.');
    }

    public function edit(Livre $livre)
    {
        return view('livres.edit', compact('livre'));
    }

    public function update(Request $request, Livre $livre)
    {
        $data = $request->validate([
            'titre'             => 'required|string|max:255',
            'auteur'            => 'required|string|max:255',
            'annee_publication' => 'required|integer|min:1000|max:' . date('Y'),
            'statut'            => 'required|in:disponible,emprunte',
        ]);
        $livre->update($data);
        return redirect()->route('livres.index')->with('success', 'Livre modifié avec succès.');
    }

    public function destroy(Livre $livre)
    {
        $livre->delete();
        return redirect()->route('livres.index')->with('success', 'Livre supprimé avec succès.');
    }
}
```

### 4. Routes

```php
// routes/web.php
Route::resource('livres', LivreController::class);
```

### 5. Vue (extrait — liste avec badge et filtre)

```blade
{{-- resources/views/livres/index.blade.php --}}
@extends('layouts.app')
@section('content')
  @if(session('success'))
    <div class="alert alert-success">{{ session('success') }}</div>
  @endif

  <form method="GET">
    <select name="statut" onchange="this.form.submit()">
      <option value="">Tous</option>
      <option value="disponible" @selected(request('statut') == 'disponible')>Disponible</option>
      <option value="emprunte" @selected(request('statut') == 'emprunte')>Emprunté</option>
    </select>
  </form>

  <table>
    @foreach($livres as $livre)
      <tr>
        <td>{{ $livre->titre }}</td>
        <td>{{ $livre->auteur }}</td>
        <td>
          <span class="badge {{ $livre->statut === 'disponible' ? 'badge-success' : 'badge-warning' }}">
            {{ $livre->statut }}
          </span>
        </td>
        <td>
          <a href="{{ route('livres.edit', $livre) }}">Modifier</a>
          <form action="{{ route('livres.destroy', $livre) }}" method="POST" style="display:inline">
            @csrf @method('DELETE')
            <button type="submit">Supprimer</button>
          </form>
        </td>
      </tr>
    @endforeach
  </table>
@endsection
```

**Points de vigilance :**
- `Route::resource()` génère **automatiquement** les 7 routes CRUD standard (`index`, `create`,
  `store`, `show`, `edit`, `update`, `destroy`) — inutile de les déclarer une par une.
- `@method('DELETE')` est indispensable dans le formulaire de suppression : les formulaires HTML
  ne connaissent que `GET`/`POST` nativement, Laravel simule les autres verbes HTTP via ce champ
  caché.
- La validation (`$request->validate(...)`) est dupliquée entre `store()` et `update()` — dans
  un vrai projet, on l'extrairait dans une **Form Request** dédiée (`php artisan make:request
  LivreRequest`, voir `cours.md` section 6) pour éviter la répétition.
- Le message de succès utilise **la session flash** (`->with('success', ...)`) : il ne survit
  qu'à la requête suivante (celle qui affiche la page après redirection), ce qui est le
  comportement voulu pour un message ponctuel.
