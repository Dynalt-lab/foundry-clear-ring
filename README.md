# KoB – Clear Ring

**Anneau transparent** laisse apparaître la carte entre la figurine et le contour de l’anneau dynamique. Le réglage est local à chaque joueur. Le module ne modifie ni les données des tokens ni les fichiers de Foundry.

## Installation et mises à jour

Dans la configuration de Foundry, ouvrez **Modules complémentaires → Installer un module** et collez ce lien dans le champ du manifeste.

```text
https://github.com/Dynalt-lab/foundry-clear-ring/releases/latest/download/module.json
```

Si vous aviez installé la version locale sans manifeste de mise à jour, fermez Foundry et déplacez son dossier Data/modules/kob-clear-ring hors de Data/modules avant de réinstaller. Conservez cette copie jusqu’à vérification. Pour les prochaines versions, utilisez **Mettre à jour** depuis la liste des modules.

1. Activez **KoB – Anneau transparent** dans votre monde.
2. Choisissez le style natif **Acier / Steel** et activez l’anneau dynamique du token. Utilisez une figurine sur fond transparent.
3. Vérifiez **Fond transparent après chargement** dans les paramètres du module. Rechargez la partie après modification.
4. Sur une carte texturée, vérifiez que le sol reste visible à l’intérieur de l’anneau.

La version 0.2.0 a été essayée sur Foundry 14.371. La compatibilité minimale déclarée est la v13. Le rendu dépend de la texture utilisée. Une légère ombre intérieure peut subsister avec Steel. Pour retrouver le fond d’origine, décochez l’option puis rechargez.

## English

Clear Ring reveals the map inside dynamic token rings. Install using the manifest above, enable the module, select **Steel** and enable the dynamic ring on a transparent token. The setting is per client. Reload after changing it. Steel may retain a faint inner shadow. Use **Update** in Foundry for future releases.

## Publication

Après validation du code, mettez à jour ensemble la version et le lien download dans module.json sur main. Le workflow teste le module, publie le manifeste et le ZIP puis vérifie leurs téléchargements publics. Conservez une adresse manifest stable.
