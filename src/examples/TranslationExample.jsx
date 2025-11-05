import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../components/LanguageSwitcher";

/**
 * This is an example component showing how to use translations in your app
 *
 * Usage Examples:
 * 1. Basic translation: t('key')
 * 2. Nested translation: t('auth.login')
 * 3. With variables: t('greeting', { name: 'John' })
 */
const TranslationExample = () => {
  const { t } = useTranslation();

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <LanguageSwitcher />
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">{t("welcome")}</h1>
        <h2 className="text-xl">{t("app_title")}</h2>

        <div className="border-t pt-4 mt-4">
          <h3 className="font-semibold mb-2">Authentication Translations:</h3>
          <ul className="space-y-1">
            <li>{t("auth.login")}</li>
            <li>{t("auth.register")}</li>
            <li>{t("auth.email")}</li>
            <li>{t("auth.password")}</li>
          </ul>
        </div>

        <div className="border-t pt-4 mt-4">
          <h3 className="font-semibold mb-2">Common Translations:</h3>
          <ul className="space-y-1">
            <li>{t("common.loading")}</li>
            <li>{t("common.submit")}</li>
            <li>{t("common.cancel")}</li>
          </ul>
        </div>

        <div className="border-t pt-4 mt-4">
          <h3 className="font-semibold mb-2">Error Messages:</h3>
          <ul className="space-y-1">
            <li>{t("errors.required_field")}</li>
            <li>{t("errors.invalid_email")}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TranslationExample;
