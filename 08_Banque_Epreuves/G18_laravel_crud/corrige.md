# Corrigé — Piste de solution (Sujet 1 détaillé, Sujets 2-3 en structure)

*Épreuve de type projet : il n'existe pas de « code unique attendu », mais une architecture
Laravel standard que tout correcteur reconnaît. Détail complet pour le Sujet 1 (le plus
autonome), structure de référence pour les Sujets 2 et 3.*

## Sujet 1 : Bibliothèque Numérique

### 1. Migration
```bash
php artisan make:model Livre -mcr   # -m migration, -c controller, -r resource
```
```php
// database/migrations/..._create_livres_table.php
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
class Livre extends Model {
    protected $fillable = ['titre', 'auteur', 'annee_publication', 'statut'];
}
```

### 3. Routes (`routes/web.php`)
```php
Route::resource('livres', LivreController::class);
```

### 4. Contrôleur (extraits)
```php
class LivreController extends Controller {
    public function index(Request $request) {
        $query = Livre::query();
        if ($request->filled('statut')) {          // filtre bonus
            $query->where('statut', $request->statut);
        }
        $livres = $query->latest()->paginate(10);
        return view('livres.index', compact('livres'));
    }

    public function store(Request $request) {
        $data = $request->validate([
            'titre'             => 'required|string|max:255',
            'auteur'            => 'required|string|max:255',
            'annee_publication' => 'required|integer|min:1000|max:' . date('Y'),
            'statut'            => 'required|in:disponible,emprunte',
        ]);
        Livre::create($data);
        return redirect()->route('livres.index')->with('success', 'Livre ajouté avec succès.');
    }

    public function update(Request $request, Livre $livre) {
        $data = $request->validate([
            'titre'             => 'required|string|max:255',
            'auteur'            => 'required|string|max:255',
            'annee_publication' => 'required|integer|min:1000|max:' . date('Y'),
            'statut'            => 'required|in:disponible,emprunte',
        ]);
        $livre->update($data);
        return redirect()->route('livres.index')->with('success', 'Livre modifié avec succès.');
    }

    public function destroy(Livre $livre) {
        $livre->delete();
        return redirect()->route('livres.index')->with('success', 'Livre supprimé avec succès.');
    }
}
```

### 5. Vue liste avec badge coloré (`resources/views/livres/index.blade.php`, extrait)
```blade
@if (session('success'))
    <div class="alert alert-success">{{ session('success') }}</div>
@endif

<a href="{{ route('livres.create') }}">Ajouter un livre</a>
<a href="{{ route('livres.index', ['statut' => 'disponible']) }}">Disponibles</a>
<a href="{{ route('livres.index', ['statut' => 'emprunte']) }}">Empruntés</a>

<table>
@foreach ($livres as $livre)
    <tr>
        <td>{{ $livre->titre }}</td>
        <td>{{ $livre->auteur }}</td>
        <td>{{ $livre->annee_publication }}</td>
        <td>
            <span class="badge {{ $livre->statut === 'disponible' ? 'badge-success' : 'badge-danger' }}">
                {{ ucfirst($livre->statut) }}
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
{{ $livres->links() }}
```

**Points clés attendus par le correcteur** : validation côté serveur (`$request->validate()`,
pas seulement HTML `required`), message flash de succès (`->with('success', ...)`), utilisation
de `Route::resource` plutôt que des routes déclarées une à une, `@csrf`/`@method('DELETE')`
obligatoires pour la suppression (un formulaire HTML natif ne connaît que GET/POST).

## Sujet 2 : Plateforme GED (structure attendue)

- **Modèles/migrations** : `Document` (numero, date, objet, reference, archivage, chemin_fichier,
  description, `#user_id`) ; utiliser `Auth::user()` intégré de Laravel pour les comptes.
- **Upload** : `$request->file('fichier')->store('documents', 'public')`, avec validation
  `mimes:pdf,jpg,png`.
- **Authentification** : `php artisan make:auth` (ou Breeze/Jetstream selon la version Laravel) —
  ne pas réimplémenter un système de login manuel.
- **Accès restreint** : middleware `auth` sur les routes (`Route::middleware('auth')->group(...)`).
- **Gestion utilisateurs (admin)** : middleware supplémentaire type `admin` (via un champ `role`
  sur `users`, ou un package de rôles).
- **Recherche/pagination** : `Document::where(...)->paginate(15)`, filtres combinés via
  `when()` sur le query builder.

## Sujet 3 : Location de véhicules (structure attendue)

- **Modèles/migrations** : `Vehicule` (marque, modele, image, prix_jour, disponible) et
  `Location` (email, nom_complet, adresse, `#vehicule_id`, date_debut, date_fin).
- **Page d'accueil** : `VehiculeController@index` liste les véhicules `where('disponible', true)`.
- **Formulaire de location** : validation des dates (`date_fin` après `date_debut`), création
  d'une `Location` liée au véhicule choisi.
- **Tableau de suivi (admin)** : route protégée par middleware `auth`/`admin`, listant
  `Location::with('vehicule')->latest()->paginate(...)`.
