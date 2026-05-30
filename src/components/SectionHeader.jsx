export default function SectionHeader({

  number,
  title,
  description

}) {

  return (

    <div className="mb-4">

      <h3 className="
        font-semibold
        text-gray-900
        text-lg
        flex
        items-center
        gap-2
      ">

        {

          number &&

          <span>
            {number}.
          </span>

        }

        {title}

      </h3>

      {

        description &&

        <p className="
          text-gray-500
          text-sm
          mt-1
        ">
          {description}
        </p>

      }

    </div>

  );

}