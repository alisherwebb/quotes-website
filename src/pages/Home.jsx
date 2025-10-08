import React from 'react'
import { useTranslation } from 'react-i18next'
import useGetData from '../hooks/useGetData';
import { Link } from 'react-router-dom';
import QuotesList from '../components/QuotesList';

function Home() {
  const { t, i18n } = useTranslation();
  const { data } = useGetData();

  return (
    <div>
      <div className="container flex flex-col items-center justify-end py-10">
        <Link className="btn btn-primary px-15 text-center" to="/create-quote">
          {t("yangiiqtibosqosh")}
        </Link>
      </div>

      <div>
        <QuotesList />
      </div>
    </div>
  );
}

export default Home;