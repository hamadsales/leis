# Aplicativo para Android

É uma Trusted Web Activity: abre https://hamadsales.github.io/leis/ em tela cheia, pelo navegador padrão do aparelho. O conteúdo e as telas vêm do site, então **mudanças no app não exigem um APK novo**. Só gere outro para mudar nome, ícone, cores de abertura ou o endereço.

## Gerar outro

Precisa do Android SDK 36 e do Java 17.

1. Suba `versionCode` e `versionName` em `app/build.gradle`.
2. Rode, dentro de `android/`:

   ```bash
   sh gradlew assembleRelease
   ```

3. Copie `app/build/outputs/apk/release/app-release.apk` para `public/baixar/trilha-juizados.apk`.
4. Atualize versão e tamanho em `src/data/apk.ts`. O `npm test` confere.

## Chave de assinatura

Fica fora deste repositório, que é público: `~/.android/leis-assinatura.keystore` e `~/.android/leis-assinatura.properties` no computador em que o APK foi gerado. A variável `LEIS_ASSINATURA` aponta para outro lugar. Guarde uma cópia dos dois arquivos. Sem eles, um APK novo não instala por cima do atual: é preciso desinstalar antes.

O site confirma que o app é dele em https://hamadsales.github.io/.well-known/assetlinks.json, que fica no repositório `hamadsales/hamadsales.github.io`. Se a chave mudar, troque a impressão digital ali; sem ela, o app abre com a barra do navegador.
